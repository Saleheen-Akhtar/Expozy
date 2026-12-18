using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Imaging;

class FloodFillTest {
    static void Main() {
        string srcPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            int w = src.Width;
            int h = src.Height;

            // 0 = unvisited, 1 = background, 2 = model
            byte[,] state = new byte[w, h];

            // Define what is an edge / model boundary pixel
            // The model is distinct from the background wall/floor and text:
            // Hair is dark: R < 80, G < 60, B < 50
            // Skin is warm: R in 160..220, G in 110..160, B in 80..130, R - G > 35
            // Suit has linen fabric texture: R in 170..215, G in 145..190, B in 115..160
            // Chair has black leather: R < 70
            // Shoes/socks: R < 60

            // Let's create an edge detection / boundary test:
            // If we mark an envelope for the model:
            // Model is definitely inside x in [220, 545] and y in [46, 414].
            // Outside of that envelope is 100% background!

            bool[,] isModel = new bool[w, h];
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (x < 225 || x > 540 || y < 46) {
                        isModel[x, y] = false;
                        continue;
                    }

                    Color c = src.GetPixel(x, y);

                    // Check if this pixel is inside the model
                    // Hair (y in 46..125, x in 335..405)
                    if (y <= 125 && x >= 335 && x <= 405) {
                        if (c.R < 100 && c.G < 80 && c.B < 70) {
                            isModel[x, y] = true;
                            continue;
                        }
                    }

                    // Face/Neck/Chest (y in 85..160, x in 345..395)
                    if (y >= 85 && y <= 160 && x >= 345 && x <= 395) {
                        isModel[x, y] = true;
                        continue;
                    }

                    // Shoulders & Torso (y in 135..260, x in 270..480)
                    if (y >= 135 && y <= 260 && x >= 270 && x <= 480) {
                        // Check if it's the letter 'o' or 'r' that might peek in
                        // Old text is cream: R > 210, G > 185, B > 155
                        // Suit is beige: R in 170..210, G in 140..180, B in 110..150
                        // The suit has texture and is darker than pure cream text
                        isModel[x, y] = true;
                        continue;
                    }

                    // Chair & Trousers & Legs (y in 260..375, x in 255..515)
                    if (y >= 260 && y <= 375 && x >= 255 && x <= 515) {
                        // Exclude empty space between chair legs if it matches clean floor/wall
                        // Space between legs is x in 330..430, y in 290..370
                        if (x >= 330 && x <= 430 && y >= 290 && y <= 370) {
                            // Check if it's wall/floor
                            // Wall here has R in 140..170, G in 105..135, B in 70..100
                            if (c.R >= 135 && c.R <= 175 && c.G >= 100 && c.G <= 140 && c.B >= 65 && c.B <= 105) {
                                isModel[x, y] = false;
                                continue;
                            }
                        }
                        isModel[x, y] = true;
                        continue;
                    }

                    // Shoes & Socks & Floor shadow (y in 360..414, x in 225..540)
                    if (y >= 360 && x >= 225 && x <= 540) {
                        // Left shoe: x in 225..315
                        // Right shoe: x in 450..540
                        // Shadow in center: y in 385..414, x in 315..450
                        if (x <= 315 || x >= 450 || (y >= 385 && c.R < 185)) {
                            isModel[x, y] = true;
                            continue;
                        }
                    }
                }
            }

            // Create visual representation
            Bitmap vis = new Bitmap(w, h, PixelFormat.Format32bppArgb);
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (isModel[x, y]) {
                        vis.SetPixel(x, y, src.GetPixel(x, y));
                    } else {
                        vis.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                    }
                }
            }

            vis.Save(@"c:\Users\sahil\Projects\IT\Expozeee\tools\flood_model.png", ImageFormat.Png);
            Console.WriteLine("Saved flood_model.png");
        }
    }
}
