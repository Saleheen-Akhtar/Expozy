using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Drawing.Text;

class ContourExpozyHero {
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

    // Exact model boundary curve functions
    static float GetModelLeftX(float y) {
        if (y < 48) return -1;
        if (y <= 70) return 360.0f - (y - 48.0f) * (15.0f / 22.0f); // 360 down to 345
        if (y <= 120) return 345.0f + (y - 70.0f) * (9.0f / 50.0f);  // 345 to 354
        if (y <= 135) return 354.0f - (y - 120.0f) * (4.0f / 15.0f); // 354 to 350
        if (y <= 150) return 350.0f - (y - 135.0f) * (30.0f / 15.0f);// 350 to 320
        if (y <= 170) return 320.0f - (y - 150.0f) * (25.0f / 20.0f);// 320 to 295
        if (y <= 190) return 295.0f - (y - 170.0f) * (17.0f / 20.0f);// 295 to 278
        if (y <= 210) return 278.0f - (y - 190.0f) * (6.0f / 20.0f); // 278 to 272
        if (y <= 240) return 272.0f + (y - 210.0f) * (3.0f / 30.0f); // 272 to 275
        return 270.0f;
    }

    static float GetModelRightX(float y) {
        if (y < 48) return -1;
        if (y <= 70) return 380.0f + (y - 48.0f) * (20.0f / 22.0f); // 380 to 400
        if (y <= 120) return 400.0f - (y - 70.0f) * (10.0f / 50.0f); // 400 to 390
        if (y <= 135) return 390.0f + (y - 120.0f) * (5.0f / 15.0f);  // 390 to 395
        if (y <= 150) return 395.0f + (y - 135.0f) * (30.0f / 15.0f); // 395 to 425
        if (y <= 170) return 425.0f + (y - 150.0f) * (30.0f / 20.0f); // 425 to 455
        if (y <= 190) return 455.0f + (y - 170.0f) * (20.0f / 20.0f); // 455 to 475
        if (y <= 210) return 475.0f + (y - 190.0f) * (5.0f / 20.0f);  // 475 to 480
        if (y <= 240) return 480.0f - (y - 210.0f) * (2.0f / 30.0f);  // 480 to 478
        return 480.0f;
    }

    static void Main() {
        string srcPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            int w = src.Width;
            int h = src.Height;

            // 1. Calibration points for background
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

            // 2. Clean base image
            Bitmap cleanImg = new Bitmap(src);

            // Text mask outside model
            bool[,] isText = new bool[w, h];
            for (int y = 0; y < 240; y++) {
                float ml = GetModelLeftX(y);
                float mr = GetModelRightX(y);

                for (int x = 0; x < w; x++) {
                    // Only mask text OUTSIDE the model:
                    bool isInsideModel = (ml > 0 && mr > 0 && x >= ml && x <= mr);
                    if (isInsideModel) continue;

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

                    // If significantly brighter than background wall, it is the old text!
                    if (diff > 30 && c.R > 150) {
                        isText[x, y] = true;
                    }
                }
            }

            // Dilate mask by 3px
            bool[,] dilated = new bool[w, h];
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (isText[x, y]) {
                        for (int dy = -3; dy <= 3; dy++) {
                            for (int dx = -3; dx <= 3; dx++) {
                                if (dx * dx + dy * dy <= 10) {
                                    int nx = x + dx;
                                    int ny = y + dy;
                                    if (nx >= 0 && nx < w && ny >= 0 && ny < h) dilated[nx, ny] = true;
                                }
                            }
                        }
                    }
                }
            }

            // Inpaint masked pixels with analytical studio background + camera film grain
            Random rnd = new Random(42);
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

            // 3. Render "EXPOZY" on text layer
            Bitmap textLayer = new Bitmap(w, h, PixelFormat.Format32bppArgb);
            using (Graphics g = Graphics.FromImage(textLayer)) {
                g.TextRenderingHint = TextRenderingHint.AntiAliasGridFit;
                g.SmoothingMode = SmoothingMode.HighQuality;

                Font font = null;
                try {
                    font = new Font("Bodoni MT", 192, FontStyle.Regular, GraphicsUnit.Pixel);
                } catch {
                    font = new Font("Georgia", 192, FontStyle.Regular, GraphicsUnit.Pixel);
                }

                Color textColor = Color.FromArgb(255, 246, 239, 229);
                using (SolidBrush brush = new SolidBrush(textColor)) {
                    string word = "EXPOZY";
                    float startX = 22.0f;
                    float endX = 718.0f;
                    float span = endX - startX;
                    float charStep = span / word.Length;
                    float startY = 20.0f;

                    for (int i = 0; i < word.Length; i++) {
                        string ch = word.Substring(i, 1);
                        SizeF chSz = g.MeasureString(ch, font);
                        float cx = startX + i * charStep + (charStep - chSz.Width) / 2.0f;
                        g.DrawString(ch, font, brush, new PointF(cx, startY));
                    }
                }
                font.Dispose();
            }

            // 4. Composite:
            // For each pixel, determine if it is inside the model or on the background wall:
            Bitmap result = new Bitmap(cleanImg);

            for (int y = 0; y < h; y++) {
                float ml = GetModelLeftX(y);
                float mr = GetModelRightX(y);

                for (int x = 0; x < w; x++) {
                    Color tc = textLayer.GetPixel(x, y);
                    if (tc.A > 0) {
                        // Compute feather distance to model boundary
                        float distToModel = 999.0f;
                        if (ml > 0 && mr > 0) {
                            if (x >= ml && x <= mr) {
                                // Inside model: 100% occluded by model!
                                distToModel = -Math.Min(x - ml, mr - x);
                            } else if (x < ml) {
                                distToModel = ml - x;
                            } else {
                                distToModel = x - mr;
                            }
                        }

                        // If outside model (> 0.5px away): draw text
                        // With 1.5px feathering
                        float textVisibility = 0.0f;
                        if (distToModel > 1.5f) textVisibility = 1.0f;
                        else if (distToModel > 0.0f) textVisibility = distToModel / 1.5f;

                        if (textVisibility > 0.0f) {
                            float alpha = (tc.A / 255.0f) * textVisibility;
                            Color baseC = cleanImg.GetPixel(x, y);
                            int r = (int)(tc.R * alpha + baseC.R * (1 - alpha));
                            int g = (int)(tc.G * alpha + baseC.G * (1 - alpha));
                            int b = (int)(tc.B * alpha + baseC.B * (1 - alpha));
                            result.SetPixel(x, y, Color.FromArgb(255, r, g, b));
                        }
                    }
                }
            }

            result.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\hero_expozy_masterpiece.jpg", ImageFormat.Jpeg);
            Console.WriteLine("Saved hero_expozy_masterpiece.jpg successfully!");
        }
    }
}
