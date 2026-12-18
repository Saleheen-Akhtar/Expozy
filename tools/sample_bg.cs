using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Imaging;

class Program {
    static void Main() {
        string srcPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            int w = src.Width;
            int h = src.Height;

            // Let's sample columns known to be mostly free of text:
            // e.g. x = 115 (gap between T and a), x = 485 (gap between r and M)
            // Let's print out some samples across different Y for these columns:
            Console.WriteLine("Y | x=115 (gap T-a) | x=485 (gap r-M) | x=730 (far right)");
            for (int y = 0; y < h; y += 30) {
                Color c1 = src.GetPixel(115, y);
                Color c2 = src.GetPixel(485, y);
                Color c3 = src.GetPixel(Math.Min(w - 2, 730), y);
                Console.WriteLine(string.Format("{0,3} | R={1,3} G={2,3} B={3,3} | R={4,3} G={5,3} B={6,3} | R={7,3} G={8,3} B={9,3}",
                    y, c1.R, c1.G, c1.B, c2.R, c2.G, c2.B, c3.R, c3.G, c3.B));
            }
        }
    }
}
