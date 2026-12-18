using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Imaging;

class CleanCutoutGenerator {
    static double[] FitPolynomial(List<Point> pts, List<double> vals) {
        int n = pts.Count;
        int m = 6;
        double[,] ata = new double[m, m];
        double[] atb = new double[m];

        for (int i = 0; i < n; i++) {
            double x = pts[i].X / 736.0;
            double y = pts[i].Y / 414.0;
            double[] basis = new double[] { 1.0, x, y, x * x, y * y, x * y };
            double v = vals[i];

            for (int r = 0; r < m; r++) {
                atb[r] += basis[r] * v;
                for (int c = 0; c < m; c++) ata[r, c] += basis[r] * basis[c];
            }
        }

        for (int i = 0; i < m; i++) {
            int maxR = i;
            for (int r = i + 1; r < m; r++) {
                if (Math.Abs(ata[r, i]) > Math.Abs(ata[maxR, i])) maxR = r;
            }
            for (int c = i; c < m; c++) {
                double tmp = ata[i, c]; ata[i, c] = ata[maxR, c]; ata[maxR, c] = tmp;
            }
            double tmpB = atb[i]; atb[i] = atb[maxR]; atb[maxR] = tmpB;

            double diag = ata[i, i];
            for (int c = i; c < m; c++) ata[i, c] /= diag;
            atb[i] /= diag;

            for (int r = 0; r < m; r++) {
                if (r != i) {
                    double factor = ata[r, i];
                    for (int c = i; c < m; c++) ata[r, c] -= factor * ata[i, c];
                    atb[r] -= factor * atb[i];
                }
            }
        }
        return atb;
    }

    static void Main() {
        string srcPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            int w = src.Width;
            int h = src.Height;

            // 1. Fit studio background surface
            List<Point> pts = new List<Point>();
            List<double> rVals = new List<double>();
            List<double> gVals = new List<double>();
            List<double> bVals = new List<double>();

            for (int y = 0; y < 350; y += 10) {
                if (y >= 60 && y <= 120) pts.Add(new Point(115, y));
                if (y < 15 || y > 235) {
                    for (int x = 5; x <= 220; x += 15) pts.Add(new Point(x, y));
                    for (int x = 525; x <= 730; x += 15) pts.Add(new Point(x, y));
                }
                if (y >= 40 && y <= 150) pts.Add(new Point(485, y));
            }

            foreach (Point p in pts) {
                Color c = src.GetPixel(p.X, p.Y);
                rVals.Add(c.R); gVals.Add(c.G); bVals.Add(c.B);
            }

            double[] coeffR = FitPolynomial(pts, rVals);
            double[] coeffG = FitPolynomial(pts, gVals);
            double[] coeffB = FitPolynomial(pts, bVals);

            // 2. Compute background distance map
            double[,] distMap = new double[w, h];
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    Color c = src.GetPixel(x, y);
                    double nx = x / 736.0;
                    double ny = y / 414.0;
                    double[] basis = new double[] { 1.0, nx, ny, nx * nx, ny * ny, nx * ny };
                    double bgR = 0, bgG = 0, bgB = 0;
                    for (int k = 0; k < 6; k++) {
                        bgR += coeffR[k] * basis[k];
                        bgG += coeffG[k] * basis[k];
                        bgB += coeffB[k] * basis[k];
                    }

                    distMap[x, y] = Math.Sqrt((c.R - bgR)*(c.R - bgR) + (c.G - bgG)*(c.G - bgG) + (c.B - bgB)*(c.B - bgB));
                }
            }

            // 3. Flood Fill from Outer Borders
            // Any pixel with x < 240 or x > 515 is definitely background (outside model)
            // Any pixel with y < 42 is definitely background
            bool[,] isBg = new bool[w, h];
            Queue<Point> q = new Queue<Point>();

            // Seed border pixels
            for (int x = 0; x < w; x++) {
                isBg[x, 0] = true; q.Enqueue(new Point(x, 0));
                // Only floor corners outside shoes
                if (x < 220 || x > 540) {
                    isBg[x, h - 1] = true; q.Enqueue(new Point(x, h - 1));
                }
            }
            for (int y = 0; y < h; y++) {
                isBg[0, y] = true; q.Enqueue(new Point(0, y));
                isBg[w - 1, y] = true; q.Enqueue(new Point(w - 1, y));
            }

            int[] dx = { 1, -1, 0, 0 };
            int[] dy = { 0, 0, 1, -1 };

            while (q.Count > 0) {
                Point p = q.Dequeue();

                for (int i = 0; i < 4; i++) {
                    int nx = p.X + dx[i];
                    int ny = p.Y + dy[i];

                    if (nx < 0 || nx >= w || ny < 0 || ny >= h) continue;
                    if (isBg[nx, ny]) continue;

                    // Condition to spread background:
                    // 1. If far outside model envelope (x < 255 or x > 495 for y < 360):
                    //    It is ALWAYS background regardless of text letters!
                    if (ny < 360 && (nx < 255 || nx > 495)) {
                        isBg[nx, ny] = true;
                        q.Enqueue(new Point(nx, ny));
                        continue;
                    }
                    if (ny < 42) {
                        isBg[nx, ny] = true;
                        q.Enqueue(new Point(nx, ny));
                        continue;
                    }

                    // 2. Around model boundary:
                    // Stop if pixel has significant color distance from background wall (it is model)
                    // Threshold of 22:
                    if (distMap[nx, ny] < 22.0) {
                        isBg[nx, ny] = true;
                        q.Enqueue(new Point(nx, ny));
                    }
                }
            }

            // 4. Create transparent cutout
            Bitmap cutout = new Bitmap(w, h, PixelFormat.Format32bppArgb);

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (isBg[x, y]) {
                        // Floor shadow extraction under shoes / chair (y >= 385, x in 220..540)
                        if (y >= 385 && x >= 220 && x <= 540) {
                            Color c = src.GetPixel(x, y);
                            // Floor base luminance is ~180. Shadow is darker (c.R < 180)
                            if (c.R < 175) {
                                int shadowIntensity = Math.Max(0, 180 - c.R);
                                byte shadowAlpha = (byte)Math.Min(220, shadowIntensity * 2.5);
                                cutout.SetPixel(x, y, Color.FromArgb(shadowAlpha, 20, 14, 10));
                                continue;
                            }
                        }
                        cutout.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                    } else {
                        // Smooth antialiased boundary
                        Color c = src.GetPixel(x, y);
                        // Check if adjacent to background for alpha feathering
                        bool nearBg = false;
                        for (int k = -1; k <= 1; k++) {
                            for (int j = -1; j <= 1; j++) {
                                int cx = x + j;
                                int cy = y + k;
                                if (cx >= 0 && cx < w && cy >= 0 && cy < h && isBg[cx, cy]) {
                                    nearBg = true;
                                    break;
                                }
                            }
                            if (nearBg) break;
                        }

                        byte a = 255;
                        if (nearBg) {
                            double dist = distMap[x, y];
                            // Feather between 15 and 35
                            double t = Math.Max(0.0, Math.Min(1.0, (dist - 15.0) / 20.0));
                            a = (byte)(160 + t * 95);
                        }

                        cutout.SetPixel(x, y, Color.FromArgb(a, c.R, c.G, c.B));
                    }
                }
            }

            cutout.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\hero_character_clean_cutout.png", ImageFormat.Png);
            Console.WriteLine("Saved hero_character_clean_cutout.png successfully!");
        }
    }
}
