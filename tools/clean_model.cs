using System;
using System.Drawing;
using System.Drawing.Imaging;

class CleanModel {
    static void Main() {
        string srcPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            int w = src.Width;
            int h = src.Height;
            Bitmap clean = new Bitmap(w, h, PixelFormat.Format32bppArgb);

            // First, let's compute the baseline clean background color for every (x, y)
            // On the far left (x=4) and far right (x=w-5):
            // We can sample the wall colors for each y
            Color[] leftCol = new Color[h];
            Color[] rightCol = new Color[h];
            for (int y = 0; y < h; y++) {
                leftCol[y] = src.GetPixel(4, y);
                rightCol[y] = src.GetPixel(w - 5, y);
            }

            // Let's create the text mask
            bool[,] mask = new bool[w, h];

            for (int y = 0; y < 240; y++) {
                for (int x = 0; x < w; x++) {
                    Color c = src.GetPixel(x, y);

                    // Background studio color expected at (x, y):
                    float tx = (float)x / (w - 1);
                    float expR = leftCol[y].R + tx * (rightCol[y].R - leftCol[y].R);
                    float expG = leftCol[y].G + tx * (rightCol[y].G - leftCol[y].G);
                    float expB = leftCol[y].B + tx * (rightCol[y].B - leftCol[y].B);

                    // Check if pixel is significantly brighter than expected background wall
                    // Text is cream: R > 175, G > 145, B > 110, brightness difference > 25
                    float diff = (c.R - expR) + (c.G - expG) + (c.B - expB);

                    // Region 1: Left background (x < 265)
                    if (x < 265 && diff > 45 && c.R > 160) {
                        mask[x, y] = true;
                    }
                    // Region 2: Right background (x > 490)
                    else if (x > 490 && diff > 45 && c.R > 160) {
                        mask[x, y] = true;
                    }
                    // Region 3: Top of letters above head (y < 42)
                    else if (y < 42 && diff > 45 && c.R > 160) {
                        mask[x, y] = true;
                    }
                    // Region 4: Letter 'l' above left shoulder (x between 265 and 320, y between 42 and 135)
                    else if (x >= 265 && x <= 320 && y >= 42 && y <= 135) {
                        // Letter l is bright cream. Ensure we don't mask suit shoulder (suit is at y > 125 or darker)
                        if (c.R > 195 && c.G > 170 && c.B > 135 && diff > 70) {
                            mask[x, y] = true;
                        }
                    }
                    // Region 5: Letter 'r' above right shoulder (x between 415 and 490, y between 42 and 135)
                    else if (x >= 415 && x <= 490 && y >= 42 && y <= 135) {
                        if (c.R > 195 && c.G > 170 && c.B > 135 && diff > 70) {
                            mask[x, y] = true;
                        }
                    }
                }
            }

            // Dilate mask slightly (1.5 px) to avoid any edge halos
            bool[,] dilated = new bool[w, h];
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (mask[x, y]) {
                        for (int dy = -2; dy <= 2; dy++) {
                            for (int dx = -2; dx <= 2; dx++) {
                                if (dx*dx + dy*dy <= 5) {
                                    int nx = x + dx;
                                    int ny = y + dy;
                                    if (nx >= 0 && nx < w && ny >= 0 && ny < h) dilated[nx, ny] = true;
                                }
                            }
                        }
                    }
                }
            }

            // Inpaint: Replace masked pixels with the studio wall gradient + subtle natural noise to match camera grain
            Random rnd = new Random(42);
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (!dilated[x, y]) {
                        clean.SetPixel(x, y, src.GetPixel(x, y));
                    } else {
                        float tx = (float)x / (w - 1);
                        int r = (int)(leftCol[y].R + tx * (rightCol[y].R - leftCol[y].R) + (rnd.Next(5) - 2));
                        int g = (int)(leftCol[y].G + tx * (rightCol[y].G - leftCol[y].G) + (rnd.Next(5) - 2));
                        int b = (int)(leftCol[y].B + tx * (rightCol[y].B - leftCol[y].B) + (rnd.Next(5) - 2));
                        r = Math.Max(0, Math.Min(255, r));
                        g = Math.Max(0, Math.Min(255, g));
                        b = Math.Max(0, Math.Min(255, b));
                        clean.SetPixel(x, y, Color.FromArgb(255, r, g, b));
                    }
                }
            }

            clean.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\model_clean_nobackgroundtext.png", ImageFormat.Png);
            Console.WriteLine("Saved model_clean_nobackgroundtext.png");
        }
    }
}
