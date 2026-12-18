using System;
using System.Drawing;

class ScanCutoutAlpha {
    static void Main() {
        string path = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\hero_character_standalone.png";
        using (Bitmap bmp = new Bitmap(path)) {
            Console.WriteLine("--- Non-transparent segments in cutout at y=160 ---");
            PrintSegments(bmp, 160);
            Console.WriteLine("--- Non-transparent segments in cutout at y=200 ---");
            PrintSegments(bmp, 200);
            Console.WriteLine("--- Non-transparent segments in cutout at y=120 ---");
            PrintSegments(bmp, 120);
        }
    }

    static void PrintSegments(Bitmap bmp, int y) {
        int start = -1;
        for (int x = 0; x < bmp.Width; x++) {
            Color c = bmp.GetPixel(x, y);
            if (c.A > 0) {
                if (start == -1) start = x;
            } else {
                if (start != -1) {
                    Console.WriteLine("  Segment: [" + start + " .. " + (x - 1) + "] (width " + (x - start) + ")");
                    start = -1;
                }
            }
        }
        if (start != -1) Console.WriteLine("  Segment: [" + start + " .. " + (bmp.Width - 1) + "]");
    }
}
