using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Imaging;

class CharacterCutout {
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

    static float GetModelLeftX(float y) {
        if (y < 42) return -1;
        if (y <= 70) return 355.0f - (y - 42.0f) * (15.0f / 28.0f); // 355 down to 340
        if (y <= 120) return 340.0f + (y - 70.0f) * (12.0f / 50.0f); // 340 to 352
        if (y <= 135) return 352.0f - (y - 120.0f) * (12.0f / 15.0f);// 352 to 340
        if (y <= 155) return 340.0f - (y - 135.0f) * (35.0f / 20.0f);// 340 to 305
        if (y <= 180) return 305.0f - (y - 155.0f) * (28.0f / 25.0f);// 305 to 277
        if (y <= 210) return 277.0f - (y - 180.0f) * (7.0f / 30.0f); // 277 to 270
        if (y <= 260) return 270.0f - (y - 210.0f) * (2.0f / 50.0f); // 270 to 268
        if (y <= 360) return 260.0f; // Left thigh / pants
        return 222.0f; // Left shoe
    }

    static float GetModelRightX(float y) {
        if (y < 42) return -1;
        if (y <= 70) return 380.0f + (y - 42.0f) * (25.0f / 28.0f); // 380 to 405
        if (y <= 120) return 405.0f - (y - 70.0f) * (15.0f / 50.0f); // 405 to 390
        if (y <= 135) return 390.0f + (y - 120.0f) * (15.0f / 15.0f); // 390 to 405
        if (y <= 155) return 405.0f + (y - 135.0f) * (35.0f / 20.0f); // 405 to 440
        if (y <= 180) return 440.0f + (y - 155.0f) * (30.0f / 25.0f); // 440 to 470
        if (y <= 210) return 470.0f + (y - 180.0f) * (12.0f / 30.0f); // 470 to 482
        if (y <= 260) return 482.0f - (y - 210.0f) * (2.0f / 50.0f);  // 482 to 480
        if (y <= 360) return 512.0f; // Right thigh / pants
        return 542.0f; // Right shoe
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

            // 2. Create high-precision transparent cutout
            Bitmap cutout = new Bitmap(w, h, PixelFormat.Format32bppArgb);

            for (int y = 0; y < h; y++) {
                float ml = GetModelLeftX(y);
                float mr = GetModelRightX(y);

                for (int x = 0; x < w; x++) {
                    Color c = src.GetPixel(x, y);

                    // Definitely outside model
                    if (y < 42 || ml < 0 || mr < 0 || x < ml - 4 || x > mr + 4) {
                        cutout.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                        continue;
                    }

                    // Background wall color at (x, y)
                    double nx = x / 736.0;
                    double ny = y / 414.0;
                    double[] basis = new double[] { 1.0, nx, ny, nx * nx, ny * ny, nx * ny };
                    double bgR = 0, bgG = 0, bgB = 0;
                    for (int k = 0; k < 6; k++) {
                        bgR += coeffR[k] * basis[k];
                        bgG += coeffG[k] * basis[k];
                        bgB += coeffB[k] * basis[k];
                    }

                    // Space between legs (under chair: y in 285..365, x in 330..430)
                    if (y >= 285 && y <= 365 && x >= 335 && x <= 425) {
                        double dR = c.R - bgR;
                        double dG = c.G - bgG;
                        double dB = c.B - bgB;
                        double distBg = Math.Sqrt(dR * dR + dG * dG + dB * dB);

                        // If it matches clean wall (not chair legs/rungs)
                        if (distBg < 15.0) {
                            cutout.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                            continue;
                        }
                    }

                    // Determine alpha:
                    // Inside core model:
                    float distToEdge = Math.Min(x - ml, mr - x);
                    byte alpha = 255;

                    if (distToEdge < 0) {
                        // Outside envelope but within 4px fringe
                        float t = (distToEdge + 4.0f) / 4.0f; // 0 to 1
                        alpha = (byte)(Math.Max(0.0f, Math.Min(1.0f, t)) * 255);
                    } else if (distToEdge < 2.0f) {
                        float t = 0.5f + (distToEdge / 2.0f) * 0.5f;
                        alpha = (byte)(Math.Max(0.0f, Math.Min(1.0f, t)) * 255);
                    }

                    // Contact shadow extraction under shoes (y >= 385, x in 215..545)
                    if (y >= 385 && (x < 240 || (x > 305 && x < 455) || x > 525)) {
                        // This is floor area where shadow casts
                        // Clean floor is around R=212, G=180, B=148
                        double lumFloor = 0.299 * bgR + 0.587 * bgG + 0.114 * bgB;
                        double lumPixel = 0.299 * c.R + 0.587 * c.G + 0.114 * c.B;
                        double shadowStrength = Math.Max(0.0, (lumFloor - lumPixel) / lumFloor);

                        if (shadowStrength < 0.05) {
                            cutout.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                            continue;
                        } else {
                            byte shadowAlpha = (byte)Math.Min(255, (int)(shadowStrength * 1.8 * 255));
                            cutout.SetPixel(x, y, Color.FromArgb(shadowAlpha, 25, 18, 12));
                            continue;
                        }
                    }

                    cutout.SetPixel(x, y, Color.FromArgb(alpha, c.R, c.G, c.B));
                }
            }

            cutout.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\hero_character_cutout.png", ImageFormat.Png);
            Console.WriteLine("Saved hero_character_cutout.png successfully!");
        }
    }
}
