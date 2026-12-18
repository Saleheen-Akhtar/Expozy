using System;
using System.Drawing;
using System.Drawing.Imaging;

class FindModelContour {
    static void Main() {
        string srcPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            int w = src.Width;
            int h = src.Height;
            Bitmap vis = new Bitmap(src);

            // Let's create an array of leftX and rightX for each row y
            int[] leftX = new int[h];
            int[] rightX = new int[h];

            for (int y = 0; y < h; y++) {
                leftX[y] = -1;
                rightX[y] = -1;

                if (y < 46) continue; // No model above y=46

                // 1. Head / Hair (y=46 to 125):
                if (y <= 125) {
                    // Hair is dark. Search inward towards x=370 (center of head)
                    for (int x = 250; x <= 370; x++) {
                        Color c = src.GetPixel(x, y);
                        // Hair is dark: R < 95, G < 75, B < 65
                        if (c.R < 95 && c.G < 75 && c.B < 65) {
                            leftX[y] = x;
                            break;
                        }
                    }
                    for (int x = 500; x >= 370; x--) {
                        Color c = src.GetPixel(x, y);
                        if (c.R < 95 && c.G < 75 && c.B < 65) {
                            rightX[y] = x;
                            break;
                        }
                    }
                }
                // 2. Neck / Collar / Upper Shoulders (y=126 to 155):
                else if (y <= 155) {
                    // Upper suit shoulders slope outwards from x~330 down to x~280 on left, and x~410 to x~470 on right
                    // Let's scan from x=240 to find the blazer edge
                    for (int x = 240; x <= 340; x++) {
                        Color c = src.GetPixel(x, y);
                        // Suit is lighter or has lapel/seam line
                        // Check if we passed the text/wall:
                        // Suit shoulder here has R > 175, G > 145, B > 115, but wall is R < 160
                        if (c.R > 185 && c.G > 155 && c.B > 125 && x > 265) {
                            leftX[y] = x;
                            break;
                        }
                    }
                    for (int x = 500; x >= 400; x--) {
                        Color c = src.GetPixel(x, y);
                        if (c.R > 185 && c.G > 155 && c.B > 125 && x < 480) {
                            rightX[y] = x;
                            break;
                        }
                    }
                }
                // 3. Torso / Arms (y=156 to 260):
                else if (y <= 260) {
                    for (int x = 240; x <= 340; x++) {
                        Color c = src.GetPixel(x, y);
                        // Left arm / sleeve edge:
                        if (c.R > 170 && c.G > 140 && c.B > 110 && x > 265) {
                            leftX[y] = x;
                            break;
                        }
                    }
                    for (int x = 510; x >= 420; x--) {
                        Color c = src.GetPixel(x, y);
                        if (c.R > 170 && c.G > 140 && c.B > 110 && x < 485) {
                            rightX[y] = x;
                            break;
                        }
                    }
                }
                // 4. Legs / Chair (y=261 to 365):
                else if (y <= 365) {
                    for (int x = 220; x <= 320; x++) {
                        Color c = src.GetPixel(x, y);
                        if (x > 255) {
                            leftX[y] = x;
                            break;
                        }
                    }
                    for (int x = 530; x >= 450; x--) {
                        Color c = src.GetPixel(x, y);
                        if (x < 515) {
                            rightX[y] = x;
                            break;
                        }
                    }
                }
                // 5. Shoes (y=366 to 414):
                else {
                    leftX[y] = 225;
                    rightX[y] = 535;
                }

                // Draw red dot at leftX and green dot at rightX for visualization
                if (leftX[y] > 0) vis.SetPixel(leftX[y], y, Color.Red);
                if (rightX[y] > 0) vis.SetPixel(rightX[y], y, Color.Lime);
            }

            vis.Save(@"c:\Users\sahil\Projects\IT\Expozeee\tools\contour_vis.png", ImageFormat.Png);
            Console.WriteLine("Saved contour_vis.png");
        }
    }
}
