using System;
using System.Collections.Generic;
using System.Drawing;

class TestDifferenceMap {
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

            // Let's test difference at several known model points:
            Point[] modelPts = new Point[] {
                new Point(370, 70),  // Hair
                new Point(370, 100), // Face/Nose
                new Point(370, 140), // Collar
                new Point(340, 180), // Blazer right chest
                new Point(420, 180), // Blazer left chest
                new Point(290, 220), // Right sleeve
                new Point(460, 220), // Left sleeve
                new Point(370, 240), // Blazer waist
                new Point(310, 310), // Right pant leg
                new Point(460, 310), // Left pant leg
                new Point(270, 390), // Left shoe
                new Point(480, 390)  // Right shoe
            };

            foreach (Point p in modelPts) {
                Color c = src.GetPixel(p.X, p.Y);
                double nx = p.X / 736.0;
                double ny = p.Y / 414.0;
                double[] basis = new double[] { 1.0, nx, ny, nx * nx, ny * ny, nx * ny };
                double bgR = 0, bgG = 0, bgB = 0;
                for (int k = 0; k < 6; k++) {
                    bgR += coeffR[k] * basis[k];
                    bgG += coeffG[k] * basis[k];
                    bgB += coeffB[k] * basis[k];
                }
                double dist = Math.Sqrt((c.R - bgR)*(c.R - bgR) + (c.G - bgG)*(c.G - bgG) + (c.B - bgB)*(c.B - bgB));
                Console.WriteLine(string.Format("Model Point ({0},{1}): Color=({2},{3},{4}) Bg=({5:F0},{6:F0},{7:F0}) Dist={8:F1}",
                    p.X, p.Y, c.R, c.G, c.B, bgR, bgG, bgB, dist));
            }
        }
    }
}
