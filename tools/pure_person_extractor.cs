using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Collections.Generic;

class PurePersonExtractor {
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

            // 2. Pure pixel classification
            bool[,] isPerson = new bool[w, h];

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    // Global limits
                    if (y < 42 || y > 413 || x < 215 || x > 542) continue;

                    Color c = src.GetPixel(x, y);

                    // A. Studio Wall check
                    double dr = c.R - bgR[x, y];
                    double dg = c.G - bgG[x, y];
                    double db = c.B - bgB[x, y];
                    double distWall = Math.Sqrt(dr*dr + dg*dg + db*db);

                    if (distWall < 14.0) continue; // It's background wall!

                    // B. Background Letters ("Tailor Me") check
                    // Only letters exist outside the head (x < 340 or x > 406 for y < 140, or x < 265 or x > 490 for y >= 140)
                    bool isLetterZone = (y < 135 && (x < 340 || x > 406)) ||
                                        (y >= 135 && y < 370 && (x < 265 || x > 490));
                    if (isLetterZone) {
                        bool isLetter = (c.R > 200 && c.G > 175 && c.B > 140 && (c.R - c.B) < 68);
                        if (isLetter) continue; // It's background typography!
                    }

                    // C. Floor check (y >= 368)
                    if (y >= 368) {
                        bool isLeftFoot = (x >= 220 && x <= 315);
                        bool isRightFoot = (x >= 450 && x <= 542);
                        if (!isLeftFoot && !isRightFoot) continue; // Floor between shoes

                        // On floor around shoes, check if floor color
                        double fdr = c.R - 200;
                        double fdg = c.G - 164;
                        double fdb = c.B - 130;
                        double distFloor = Math.Sqrt(fdr*fdr + fdg*fdg + fdb*fdb);
                        if (distFloor < 28.0 && c.R > 170) continue; // Clean floor
                    }

                    // D. Under-chair background opening (y in 276..370, x in 346..394)
                    if (y >= 276 && y <= 370 && x >= 346 && x <= 394) {
                        // In this opening, only thin chrome chair legs (distWall > 25) should stay
                        if (distWall < 22.0) continue;
                    }

                    isPerson[x, y] = true;
                }
            }

            // 3. Keep ONLY the main connected character component (eliminates any stray noise)
            bool[,] connected = new bool[w, h];
            Queue<Point> q = new Queue<Point>();

            // Seeds on known core model locations: face, chest, lap, knees, shoes
            int[] sx = new int[] { 374, 374, 374, 320, 430, 270, 490 };
            int[] sy = new int[] {  80, 180, 240, 300, 300, 395, 395 };

            for (int i = 0; i < sx.Length; i++) {
                if (isPerson[sx[i], sy[i]] && !connected[sx[i], sy[i]]) {
                    connected[sx[i], sy[i]] = true;
                    q.Enqueue(new Point(sx[i], sy[i]));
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
                        if (!connected[nx, ny] && isPerson[nx, ny]) {
                            connected[nx, ny] = true;
                            q.Enqueue(new Point(nx, ny));
                        }
                    }
                }
            }

            // 4. Fill internal fabric pinholes (2-pixel radius)
            bool[,] filled = new bool[w, h];
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (connected[x, y]) {
                        filled[x, y] = true;
                    } else {
                        int count = 0;
                        for (int sy2 = -2; sy2 <= 2; sy2++) {
                            for (int sx2 = -2; sx2 <= 2; sx2++) {
                                int cx = x + sx2; int cy = y + sy2;
                                if (cx >= 0 && cx < w && cy >= 0 && cy < h && connected[cx, cy]) count++;
                            }
                        }
                        if (count >= 16) filled[x, y] = true;
                    }
                }
            }

            // 5. Render final cutout with alpha antialiasing & shoe floor shadow
            Bitmap cutout = new Bitmap(w, h, PixelFormat.Format32bppArgb);

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (!filled[x, y]) {
                        // Natural ground contact shadow under shoes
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
                        for (int sy2 = -1; sy2 <= 1; sy2++) {
                            for (int sx2 = -1; sx2 <= 1; sx2++) {
                                int cx = x + sx2; int cy = y + sy2;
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
            Console.WriteLine("Saved pure character cutout successfully!");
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
