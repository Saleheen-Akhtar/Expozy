using System;
using System.Drawing;
using System.Drawing.Imaging;

class InpaintBackground {
    static void Main() {
        string srcPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            int w = src.Width;
            int h = src.Height;
            Bitmap result = new Bitmap(w, h, PixelFormat.Format32bppArgb);

            // First, let's create a robust mask for all text
            // Text is in the upper portion (y < 250)
            bool[,] isText = new bool[w, h];

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    Color c = src.GetPixel(x, y);

                    // Only consider y < 255 where text resides
                    if (y < 255) {
                        // Region 1: Left side (x < 235) - contains "T", "a", "i"
                        if (x < 235) {
                            if (c.R > 170 && c.G > 138 && c.B > 100) {
                                isText[x, y] = true;
                            }
                        }
                        // Region 2: Right side (x > 505) - contains "M", "e"
                        else if (x > 505) {
                            if (c.R > 170 && c.G > 138 && c.B > 100) {
                                isText[x, y] = true;
                            }
                        }
                        // Region 3: Near middle letters "l", "o", "r"
                        // Top of letters (y < 42):
                        else if (y < 42) {
                            if (c.R > 170 && c.G > 138 && c.B > 100) {
                                isText[x, y] = true;
                            }
                        }
                        // Around neck / ear / hair:
                        // The text "r" is to the right of head: x between 395 and 485, y between 42 and 130
                        else if (x >= 405 && x <= 485 && y >= 42 && y <= 130) {
                            // Text is cream (R > 190, G > 165, B > 130) and far from dark hair/neck
                            if (c.R > 190 && c.G > 165 && c.B > 130) {
                                isText[x, y] = true;
                            }
                        }
                        // Left arm gap (between chair and arm): x between 250 and 310, y between 50 and 130
                        else if (x >= 240 && x <= 295 && y >= 42 && y <= 130) {
                            if (c.R > 195 && c.G > 170 && c.B > 135) {
                                isText[x, y] = true;
                            }
                        }
                    }
                }
            }

            // Dilate mask by 2 pixels to cover antialiased edges
            bool[,] dilated = new bool[w, h];
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (isText[x, y]) {
                        for (int dy = -2; dy <= 2; dy++) {
                            for (int dx = -2; dx <= 2; dx++) {
                                int nx = x + dx;
                                int ny = y + dy;
                                if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
                                    dilated[nx, ny] = true;
                                }
                            }
                        }
                    }
                }
            }

            // Inpaint masked pixels:
            // For each masked pixel, interpolate from nearest clean background pixels horizontally
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (!dilated[x, y]) {
                        result.SetPixel(x, y, src.GetPixel(x, y));
                    } else {
                        // Find closest clean pixel to the left and to the right on this row
                        int leftX = x - 1;
                        while (leftX >= 0 && dilated[leftX, y]) leftX--;

                        int rightX = x + 1;
                        while (rightX < w && dilated[rightX, y]) rightX++;

                        Color cL = (leftX >= 0) ? src.GetPixel(leftX, y) : Color.Empty;
                        Color cR = (rightX < w) ? src.GetPixel(rightX, y) : Color.Empty;

                        if (leftX >= 0 && rightX < w) {
                            float t = (float)(x - leftX) / (rightX - leftX);
                            int r = (int)(cL.R + t * (cR.R - cL.R));
                            int g = (int)(cL.G + t * (cR.G - cL.G));
                            int b = (int)(cL.B + t * (cR.B - cL.B));
                            result.SetPixel(x, y, Color.FromArgb(255, r, g, b));
                        } else if (leftX >= 0) {
                            result.SetPixel(x, y, cL);
                        } else if (rightX < w) {
                            result.SetPixel(x, y, cR);
                        } else {
                            result.SetPixel(x, y, src.GetPixel(x, y));
                        }
                    }
                }
            }

            result.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\model_clean_bg.png", ImageFormat.Png);
            Console.WriteLine("Saved model_clean_bg.png successfully!");
        }
    }
}
