using System;
using System.IO;
using System.Drawing;
using System.Drawing.Imaging;
using System.Collections.Generic;

class BlobCutout {
    static void Main() {
        string refPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\reference_hero_uploaded.png";
        using (Bitmap src = new Bitmap(refPath)) {
            int w = src.Width;
            int h = src.Height;

            // 1. Background wall model
            List<Point> pts = new List<Point>();
            List<double> rList = new List<double>();
            List<double> gList = new List<double>();
            List<double> bList = new List<double>();

            for (int y = 0; y < 350; y += 6) {
                for (int x = 0; x < w; x += 8) {
                    bool isWallZone = (y < 38) ||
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

            // 2. Identify Non-Background pixels
            // A pixel is NOT background if:
            // - It differs from wall gradient by distance > 14
            // - AND it's within global bounds y in [42..413], x in [215..545]
            bool[,] isForegroundCandidate = new bool[w, h];

            for (int y = 42; y <= 413; y++) {
                for (int x = 215; x <= 545; x++) {
                    Color c = src.GetPixel(x, y);
                    double dr = c.R - bgR[x, y];
                    double dg = c.G - bgG[x, y];
                    double db = c.B - bgB[x, y];
                    double distWall = Math.Sqrt(dr*dr + dg*dg + db*db);

                    // Floor check (y >= 368)
                    if (y >= 368) {
                        // Floor is around (200, 164, 130)
                        double fdr = c.R - 200;
                        double fdg = c.G - 164;
                        double fdb = c.B - 130;
                        double distFloor = Math.Sqrt(fdr*fdr + fdg*fdg + fdb*fdb);
                        if (distFloor < 30.0 && c.R > 165) continue; // Floor
                    }

                    // Wall check
                    if (distWall > 14.0) {
                        isForegroundCandidate[x, y] = true;
                    }
                }
            }

            // Also remove background space under chair opening (y in 276..370, x in 346..394)
            for (int y = 276; y <= 370; y++) {
                for (int x = 346; x <= 394; x++) {
                    Color c = src.GetPixel(x, y);
                    double dr = c.R - bgR[x, y];
                    double dg = c.G - bgG[x, y];
                    double db = c.B - bgB[x, y];
                    double distWall = Math.Sqrt(dr*dr + dg*dg + db*db);
                    if (distWall < 22.0) {
                        isForegroundCandidate[x, y] = false;
                    }
                }
            }

            // 3. Flood Fill the Character Blob starting from chest (368, 200)
            bool[,] characterBlob = new bool[w, h];
            Queue<Point> q = new Queue<Point>();

            // Seed at center of chest and knees
            int[] seedX = new int[] { 368, 368, 320, 430, 280, 480 };
            int[] seedY = new int[] { 180, 240, 300, 300, 395, 395 };

            for (int s = 0; s < seedX.Length; s++) {
                int sx = seedX[s]; int sy = seedY[s];
                if (isForegroundCandidate[sx, sy] && !characterBlob[sx, sy]) {
                    characterBlob[sx, sy] = true;
                    q.Enqueue(new Point(sx, sy));
                }
            }

            int[] dx = new int[] { -1, 1, 0, 0, -1, -1, 1, 1 };
            int[] dy = new int[] { 0, 0, -1, 1, -1, 1, -1, 1 };

            while (q.Count > 0) {
                Point p = q.Dequeue();
                for (int i = 0; i < 8; i++) {
                    int nx = p.X + dx[i];
                    int ny = p.Y + dy[i];
                    if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
                        if (!characterBlob[nx, ny] && isForegroundCandidate[nx, ny]) {
                            // Don't leak into letters 'i' (x < 280, y < 140) or 'M' (x > 470, y < 140)
                            if (ny < 140 && (nx < 280 || nx > 465)) continue;
                            if (ny < 120 && (nx < 335 || nx > 408)) continue;

                            characterBlob[nx, ny] = true;
                            q.Enqueue(new Point(nx, ny));
                        }
                    }
                }
            }

            Console.WriteLine("Character blob connected.");

            // 4. Fill internal fabric pinholes
            bool[,] filled = new bool[w, h];
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (characterBlob[x, y]) {
                        filled[x, y] = true;
                    } else {
                        int c = 0;
                        for (int sy = -2; sy <= 2; sy++) {
                            for (int sx = -2; sx <= 2; sx++) {
                                int cx = x + sx; int cy = y + sy;
                                if (cx >= 0 && cx < w && cy >= 0 && cy < h && characterBlob[cx, cy]) c++;
                            }
                        }
                        if (c >= 18) filled[x, y] = true;
                    }
                }
            }

            // 5. Render Cutout with antialiased edge & floor shadow
            Bitmap cutout = new Bitmap(w, h, PixelFormat.Format32bppArgb);

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (!filled[x, y]) {
                        // Contact shadow under shoes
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
                                if (cx >= 0 && cx < w && cy >= 0 && cy < h && filled[cx, cy]) neighbors++;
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
            Console.WriteLine("Saved blob-segmented hero_character_standalone.png!");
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
