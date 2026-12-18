using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Imaging;

class DifferenceMatting {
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

            // 1. Fit studio background surface from known clean points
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

            // 2. Perform difference matting
            Bitmap cutout = new Bitmap(w, h, PixelFormat.Format32bppArgb);

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    // Far borders outside model envelope
                    if (y < 42 || x < 215 || x > 545) {
                        cutout.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                        continue;
                    }

                    Color c = src.GetPixel(x, y);

                    // Reconstruct analytical background color
                    double nx = x / 736.0;
                    double ny = y / 414.0;
                    double[] basis = new double[] { 1.0, nx, ny, nx * nx, ny * ny, nx * ny };
                    double bgR = 0, bgG = 0, bgB = 0;
                    for (int k = 0; k < 6; k++) {
                        bgR += coeffR[k] * basis[k];
                        bgG += coeffG[k] * basis[k];
                        bgB += coeffB[k] * basis[k];
                    }

                    double dR = c.R - bgR;
                    double dG = c.G - bgG;
                    double dB = c.B - bgB;
                    double dist = Math.Sqrt(dR * dR + dG * dG + dB * dB);

                    // Floor contact shadow handling (y >= 385)
                    if (y >= 385 && (x < 240 || (x > 310 && x < 450) || x > 530)) {
                        // In shadow area, floor is darkened
                        if (c.R < bgR - 8) {
                            double shadowDist = bgR - c.R;
                            byte shadowA = (byte)Math.Min(220, (shadowDist / 60.0) * 255);
                            cutout.SetPixel(x, y, Color.FromArgb(shadowA, 25, 18, 12));
                        } else {
                            cutout.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                        }
                        continue;
                    }

                    // Inside model envelope:
                    // If dist is small (< 12), it's the background wall (e.g. between chair legs or outside neck)
                    if (dist < 12.0) {
                        cutout.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                    } else if (dist < 26.0) {
                        // Soft antialiased edge ramp
                        float t = (float)((dist - 12.0) / (26.0 - 12.0));
                        byte alpha = (byte)(t * 255);
                        cutout.SetPixel(x, y, Color.FromArgb(alpha, c.R, c.G, c.B));
                    } else {
                        // Full opacity foreground model
                        cutout.SetPixel(x, y, Color.FromArgb(255, c.R, c.G, c.B));
                    }
                }
            }

            cutout.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\hero_model_diff_matting.png", ImageFormat.Png);
            Console.WriteLine("Saved hero_model_diff_matting.png successfully!");
        }
    }
}
