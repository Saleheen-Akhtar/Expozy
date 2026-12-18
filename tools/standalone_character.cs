using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Imaging;

class PerfectCharacterLayer {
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
        string pristinePath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\pristine_clean_base.png";
        using (Bitmap src = new Bitmap(pristinePath)) {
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

            // 2. Binary mask generation
            bool[,] mask = new bool[w, h];

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    // Definite outside zones:
                    if (y < 42 || x < 218 || x > 542) continue;
                    // Region 1: Head & Hair & Neck (y <= 118)
                    if (y <= 118 && (x < 348 || x > 396)) continue;

                    // Region 2: Shoulder slope (y in 119..145)
                    if (y > 118 && y <= 145) {
                        float t = (y - 118.0f) / 27.0f;
                        float leftS = 354.0f - t * (354.0f - 264.0f);
                        float rightS = 388.0f + t * (485.0f - 388.0f);
                        if (x < leftS || x > rightS) continue;
                    }

                    // Region 3: Blazer Arms & Torso (y in 146..265)
                    if (y > 145 && y <= 265 && (x < 262 || x > 492)) continue;

                    // Region 4: Trousers & Thighs (y in 266..370)
                    if (y > 265 && y <= 370 && (x < 252 || x > 516)) continue;

                    // Region 5: Shoes and Floor (y >= 371)
                    if (y > 370) {
                        bool isLeftShoe = (x >= 220 && x <= 315);
                        bool isRightShoe = (x >= 450 && x <= 542);
                        if (!isLeftShoe && !isRightShoe) continue;
                    }

                    // Space under chair (y in 280..358, x in 336..424): completely clear background
                    if (y >= 280 && y <= 358 && x >= 336 && x <= 424) continue;

                    // Background wall distance
                    double nx = x / 736.0;
                    double ny = y / 414.0;
                    double[] basis = new double[] { 1.0, nx, ny, nx * nx, ny * ny, nx * ny };
                    double bgR = 0, bgG = 0, bgB = 0;
                    for (int k = 0; k < 6; k++) {
                        bgR += coeffR[k] * basis[k];
                        bgG += coeffG[k] * basis[k];
                        bgB += coeffB[k] * basis[k];
                    }

                    Color c = src.GetPixel(x, y);
                    double dist = Math.Sqrt((c.R - bgR)*(c.R - bgR) + (c.G - bgG)*(c.G - bgG) + (c.B - bgB)*(c.B - bgB));

                    // In the core torso/body (y in 140..370, x in 280..470):
                    // Use very low threshold (dist > 5) so no suit folds are ever lost!
                    if (y >= 140 && y <= 370 && x >= 280 && x <= 470) {
                        if (dist > 5.0) mask[x, y] = true;
                    } else {
                        if (dist > 14.0) mask[x, y] = true;
                    }
                }
            }

            // 3. Morphological close (dilate by 2 then erode by 2) to fill any tiny pinholes in fabric
            bool[,] dilated = new bool[w, h];
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (mask[x, y]) {
                        for (int dy = -2; dy <= 2; dy++) {
                            for (int dx = -2; dx <= 2; dx++) {
                                int nx = x + dx; int ny = y + dy;
                                if (nx >= 0 && nx < w && ny >= 0 && ny < h) dilated[nx, ny] = true;
                            }
                        }
                    }
                }
            }

            bool[,] closed = new bool[w, h];
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    bool allD = true;
                    for (int dy = -2; dy <= 2; dy++) {
                        for (int dx = -2; dx <= 2; dx++) {
                            int nx = x + dx; int ny = y + dy;
                            if (nx < 0 || nx >= w || ny < 0 || ny >= h || !dilated[nx, ny]) {
                                allD = false; break;
                            }
                        }
                        if (!allD) break;
                    }
                    closed[x, y] = allD;
                }
            }

            // 4. Create final cutout
            Bitmap cutout = new Bitmap(w, h, PixelFormat.Format32bppArgb);

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (!closed[x, y]) {
                        // Soft contact shadow under chair / shoes
                        if (y >= 385 && x >= 230 && x <= 530) {
                            Color c = src.GetPixel(x, y);
                            if (c.R < 170) {
                                int intensity = Math.Max(0, 170 - c.R);
                                byte shadowA = (byte)Math.Min(220, intensity * 2.5);
                                cutout.SetPixel(x, y, Color.FromArgb(shadowA, 25, 18, 12));
                                continue;
                            }
                        }
                        cutout.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                    } else {
                        Color c = src.GetPixel(x, y);
                        // Edge antialiasing: check if near background
                        bool nearBg = false;
                        for (int dy = -1; dy <= 1; dy++) {
                            for (int dx = -1; dx <= 1; dx++) {
                                int nx = x + dx; int ny = y + dy;
                                if (nx >= 0 && nx < w && ny >= 0 && ny < h && !closed[nx, ny]) {
                                    nearBg = true; break;
                                }
                            }
                            if (nearBg) break;
                        }

                        byte a = nearBg ? (byte)215 : (byte)255;
                        cutout.SetPixel(x, y, Color.FromArgb(a, c.R, c.G, c.B));
                    }
                }
            }

            cutout.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\hero_character_standalone.png", ImageFormat.Png);
            Console.WriteLine("Saved hero_character_standalone.png successfully!");
        }
    }
}
