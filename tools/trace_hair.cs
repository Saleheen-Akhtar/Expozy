using System;
using System.Drawing;

class TraceHairAndLetters {
    static void Main() {
        string refPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\reference_hero_uploaded.png";
        using (Bitmap bmp = new Bitmap(refPath)) {
            Console.WriteLine("--- Scan vertical line at x=374 (center of head) from y=30 to 60 ---");
            for (int y = 30; y <= 60; y++) {
                Color c = bmp.GetPixel(374, y);
                Console.WriteLine("y=" + y + ": RGB(" + c.R + "," + c.G + "," + c.B + ")");
            }

            Console.WriteLine("--- Scan left elbow connection y=200..240 from x=260 to 300 ---");
            for (int y = 200; y <= 240; y += 10) {
                for (int x = 260; x <= 300; x += 10) {
                    Color c = bmp.GetPixel(x, y);
                    Console.WriteLine("(" + x + "," + y + ") RGB(" + c.R + "," + c.G + "," + c.B + ")");
                }
            }
        }
    }
}
