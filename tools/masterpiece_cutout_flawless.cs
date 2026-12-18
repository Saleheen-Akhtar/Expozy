using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Collections.Generic;

class MasterpieceCutoutFlawless {
    static void Main() {
        string refPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\reference_hero_uploaded.png";
        using (Bitmap src = new Bitmap(refPath)) {
            int w = src.Width;
            int h = src.Height;

            // 1. Precise background wall model
            List<Point> pts = new List<Point>();
            List<double> rList = new List<double>();
            List<double> gList = new List<double>();
            List<double> bList = new List<double>();

            for (int y = 0; y < 350; y += 6) {
                for (int x = 0; x < w; x += 8) {
                    bool isWallZone = (y < 35) ||
                        (y < 350 && (x <= 45 || (x >= 90 && x <= 130) || (x >= 165 && x <= 215) ||
                                     (x >= 560 && x <= 600) || (x >= 630 && x <= 650) || x >= 680));
                    if (isWallZone) {
                        Color c = src.GetPixel(x, y);
                        if (c.R < 185 && c.R > 105) {
                            pts.Add(new Point(x, y));
                            rList.Add(c.R);
                            gList.Add(c.G);
                            bList.Add(c.B);
                        }
                    }
                }
            }

            double[] cR = FitPoly(pts, rList, w, h);
            double[] cG = FitPoly(pts, gList, w, h);
            double[] cB = FitPoly(pts, bList, w, h);

            double[,] bgR = new double[w, h];
            double[,] bgG = new double[w, h];
            double[,] bgB = new double[w, h];

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    double nx = (double)x / w;
                    double ny = (double)y / h;
                    double[] b = new double[] { 1.0, nx, ny, nx*nx, ny*ny, nx*ny };
                    for (int k = 0; k < 6; k++) {
                        bgR[x, y] += cR[k] * b[k];
                        bgG[x, y] += cG[k] * b[k];
                        bgB[x, y] += cB[k] * b[k];
                    }
                }
            }

            // 2. Classify foreground
            bool[,] fg = new bool[w, h];

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    // Global Y bounds (hair curls start at y=40, shoes touch 412)
                    if (y < 40 || y > 413) continue;

                    // A. Head (y in [40..104]): span [338..410] perfectly captures full curls without touching letters
                    if (y <= 104) {
                        if (x < 338 || x > 410) continue;
                    }
                    // B. Smooth continuous shoulder slope (y in [105..165])
                    else if (y <= 165) {
                        float t = (y - 105.0f) / 60.0f;
                        float ease = t * t * (3.0f - 2.0f * t);
                        int leftLimit = (int)(338.0f - ease * (338.0f - 262.0f));
                        int rightLimit = (int)(410.0f + ease * (490.0f - 410.0f));
                        if (x < leftLimit || x > rightLimit) continue;
                    }
                    // C. Torso, Arms, Trousers, Chair (y in [166..370])
                    else if (y <= 370) {
                        if (x < 260 || x > 492) continue;

                        // Center opening under chair: y in [276..370], x in [346..394]
                        if (y >= 276 && x >= 346 && x <= 394) {
                            Color cUnder = src.GetPixel(x, y);
                            double drU = cUnder.R - bgR[x, y];
                            double dgU = cUnder.G - bgG[x, y];
                            double dbU = cUnder.B - bgB[x, y];
                            double distU = Math.Sqrt(drU*drU + dgU*dgU + dbU*dbU);
                            if (distU < 20.0) continue; // background wall under chair
                        }
                    }
                    // D. Shoes & Floor: y in [371..413]
                    else {
                        bool isLeftShoe = (x >= 220 && x <= 315);
                        bool isRightShoe = (x >= 450 && x <= 542);
                        if (!isLeftShoe && !isRightShoe) continue;
                    }

                    // Solid inner body guarantee:
                    // Chest/Torso is 100% solid fabric & shirt (no wall can ever be here)
                    bool isSolidCore = (y >= 135 && y <= 265 && x >= 285 && x <= 470) ||
                                      (y >= 266 && y <= 365 && x >= 268 && x <= 340) || // left thigh
                                      (y >= 266 && y <= 365 && x >= 400 && x <= 485);   // right thigh

                    if (!isSolidCore) {
                        // Wall removal near edges
                        Color c = src.GetPixel(x, y);
                        double dr = c.R - bgR[x, y];
                        double dg = c.G - bgG[x, y];
                        double db = c.B - bgB[x, y];
                        double distWall = Math.Sqrt(dr*dr + dg*dg + db*db);

                        // Floor check (y >= 368)
                        if (y >= 368) {
                            double fdr = c.R - 200;
                            double fdg = c.G - 164;
                            double fdb = c.B - 130;
                            double distFloor = Math.Sqrt(fdr*fdr + fdg*fdg + fdb*fdb);
                            if (distFloor < 30.0 && c.R > 165) continue;
                        }

                        if (distWall < 14.0) continue;
                    }

                    fg[x, y] = true;
                }
            }

            // 3. Pin-hole closing (fill tiny pinholes)
            bool[,] closed = new bool[w, h];
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (fg[x, y]) {
                        closed[x, y] = true;
                    } else {
                        int count = 0;
                        for (int sy = -1; sy <= 1; sy++) {
                            for (int sx = -1; sx <= 1; sx++) {
                                int cx = x + sx; int cy = y + sy;
                                if (cx >= 0 && cx < w && cy >= 0 && cy < h && fg[cx, cy]) count++;
                            }
                        }
                        if (count >= 5) closed[x, y] = true;
                    }
                }
            }

            // 4. Render cutout with alpha antialiasing & natural floor contact shadow
            Bitmap cutout = new Bitmap(w, h, PixelFormat.Format32bppArgb);

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (!closed[x, y]) {
                        // Contact shadow on floor under shoes
                        if (y >= 396 && ((x >= 220 && x <= 315) || (x >= 450 && x <= 540))) {
                            Color c = src.GetPixel(x, y);
                            if (c.R < 155) {
                                int dark = Math.Max(0, 155 - c.R);
                                byte shadowAlpha = (byte)Math.Min(220, dark * 2.5);
                                cutout.SetPixel(x, y, Color.FromArgb(shadowAlpha, 22, 16, 12));
                                continue;
                            }
                        }
                        cutout.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                    } else {
                        Color c = src.GetPixel(x, y);

                        // Antialiasing: check 8 neighbors
                        int neighbors = 0;
                        for (int sy = -1; sy <= 1; sy++) {
                            for (int sx = -1; sx <= 1; sx++) {
                                int cx = x + sx; int cy = y + sy;
                                if (cx >= 0 && cx < w && cy >= 0 && cy < h && closed[cx, cy]) neighbors++;
                            }
                        }

                        byte a = 255;
                        if (neighbors < 8) {
                            a = (byte)(neighbors * 28 + 31);
                        }
                        cutout.SetPixel(x, y, Color.FromArgb(a, c.R, c.G, c.B));
                    }
                }
            }

            cutout.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\hero_character_standalone.png", ImageFormat.Png);
            Console.WriteLine("Saved flawless masterpiece hero_character_standalone.png!");
        }
    }

    static double[] FitPoly(List<Point> pts, List<double> vals, int w, int h) {
        int m = 6;
        double[,] ata = new double[m, m];
        double[] atb = new double[m];
        for (int i = 0; i < pts.Count; i++) {
            double x = (double)pts[i].X / w;
            double y = (double)pts[i].Y / h;
            double[] b = new double[] { 1.0, x, y, x*x, y*y, x*y };
            double v = vals[i];
            for (int r = 0; r < m; r++) {
                atb[r] += b[r] * v;
                for (int c = 0; c < m; c++) ata[r, c] += b[r] * b[c];
            }
        }
        for (int i = 0; i < m; i++) {
            int maxR = i;
            for (int r = i + 1; r < m; r++) if (Math.Abs(ata[r, i]) > Math.Abs(ata[maxR, i])) maxR = r;
            for (int c = i; c < m; c++) { double t = ata[i, c]; ata[i, c] = ata[maxR, c]; ata[maxR, c] = t; }
            double tb = atb[i]; atb[i] = atb[maxR]; atb[maxR] = tb;
            double d = ata[i, i];
            for (int c = i; c < m; c++) ata[i, c] /= d;
            atb[i] /= d;
            for (int r = 0; r < m; r++) {
                if (r != i) {
                    double f = ata[r, i];
                    for (int c = i; c < m; c++) ata[r, c] -= f * ata[i, c];
                    atb[r] -= f * atb[i];
                }
            }
        }
        return atb;
    }
}
