using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Drawing.Text;

class MasterpieceExpozyHero {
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

    // Exact model boundary
    static bool IsInsideModel(int x, int y) {
        if (y < 42) return false;
        // Head & Hair
        if (y <= 135) {
            return (x >= 320 && x <= 425);
        }
        // Shoulders, Blazer, Arms
        if (y <= 265) {
            float t = (y - 135.0f) / 35.0f;
            t = Math.Max(0.0f, Math.Min(1.0f, t));
            float leftBoundary = 320.0f - t * (320.0f - 268.0f);
            float rightBoundary = 425.0f + t * (488.0f - 425.0f);
            return (x >= leftBoundary && x <= rightBoundary);
        }
        // Chair, Trousers, Legs, Shoes
        return (x >= 215 && x <= 545);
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

            // 2. Clean base image: inpaint ONLY pixels outside the model that are old text
            Bitmap cleanImg = new Bitmap(src);
            bool[,] isText = new bool[w, h];

            for (int y = 0; y < 240; y++) {
                for (int x = 0; x < w; x++) {
                    // Protected center zone for head and model: never text!
                    if (x >= 315 && x <= 425 && y >= 40) continue;
                    if (IsInsideModel(x, y)) continue;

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

                    double diff = (c.R - bgR) + (c.G - bgG) + (c.B - bgB);
                    if (diff > 30 && c.R > 150) {
                        isText[x, y] = true;
                    }
                }
            }

            // Dilate mask by 3px, strictly outside model
            bool[,] dilated = new bool[w, h];
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (isText[x, y]) {
                        for (int dy = -3; dy <= 3; dy++) {
                            for (int dx = -3; dx <= 3; dx++) {
                                if (dx * dx + dy * dy <= 10) {
                                    int nx = x + dx;
                                    int ny = y + dy;
                                    if (nx >= 0 && nx < w && ny >= 0 && ny < h && !IsInsideModel(nx, ny) && !(nx >= 315 && nx <= 425 && ny >= 40)) {
                                        dilated[nx, ny] = true;
                                    }
                                }
                            }
                        }
                    }
                }
            }

            // Inpaint dilated text pixels
            Random rnd = new Random(1337);
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (dilated[x, y]) {
                        double nx = x / 736.0;
                        double ny = y / 414.0;
                        double[] basis = new double[] { 1.0, nx, ny, nx * nx, ny * ny, nx * ny };
                        double bgR = 0, bgG = 0, bgB = 0;
                        for (int k = 0; k < 6; k++) {
                            bgR += coeffR[k] * basis[k];
                            bgG += coeffG[k] * basis[k];
                            bgB += coeffB[k] * basis[k];
                        }
                        int grain = rnd.Next(7) - 3;
                        int r = Math.Max(0, Math.Min(255, (int)(bgR + grain)));
                        int g = Math.Max(0, Math.Min(255, (int)(bgG + grain)));
                        int b = Math.Max(0, Math.Min(255, (int)(bgB + grain)));
                        cleanImg.SetPixel(x, y, Color.FromArgb(255, r, g, b));
                    }
                }
            }

            // 3. Render "EXPOZY" onto text layer
            Bitmap textLayer = new Bitmap(w, h, PixelFormat.Format32bppArgb);
            using (Graphics g = Graphics.FromImage(textLayer)) {
                g.TextRenderingHint = TextRenderingHint.AntiAliasGridFit;
                g.SmoothingMode = SmoothingMode.HighQuality;

                Font font = null;
                try {
                    font = new Font("Bodoni MT", 195, FontStyle.Regular, GraphicsUnit.Pixel);
                } catch {
                    font = new Font("Georgia", 195, FontStyle.Regular, GraphicsUnit.Pixel);
                }

                Color textColor = Color.FromArgb(255, 246, 239, 229);
                using (SolidBrush brush = new SolidBrush(textColor)) {
                    string word = "EXPOZY";
                    float startX = 22.0f;
                    float endX = 718.0f;
                    float span = endX - startX;
                    float charStep = span / word.Length;
                    float startY = 18.0f;

                    for (int i = 0; i < word.Length; i++) {
                        string ch = word.Substring(i, 1);
                        SizeF chSz = g.MeasureString(ch, font);
                        float cx = startX + i * charStep + (charStep - chSz.Width) / 2.0f;
                        g.DrawString(ch, font, brush, new PointF(cx, startY));
                    }
                }
                font.Dispose();
            }

            // 4. Composite: Draw text layer ONLY where NOT occluded by model
            Bitmap heroResult = new Bitmap(cleanImg);

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    Color tc = textLayer.GetPixel(x, y);
                    if (tc.A > 0) {
                        // If outside model, composite text!
                        if (!IsInsideModel(x, y)) {
                            float alpha = tc.A / 255.0f;
                            Color baseC = cleanImg.GetPixel(x, y);
                            int r = (int)(tc.R * alpha + baseC.R * (1 - alpha));
                            int g = (int)(tc.G * alpha + baseC.G * (1 - alpha));
                            int b = (int)(tc.B * alpha + baseC.B * (1 - alpha));
                            heroResult.SetPixel(x, y, Color.FromArgb(255, r, g, b));
                        }
                    }
                }
            }

            heroResult.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\hero_expozy_masterpiece.jpg", ImageFormat.Jpeg);
            Console.WriteLine("Saved hero_expozy_masterpiece.jpg successfully!");
        }
    }
}
