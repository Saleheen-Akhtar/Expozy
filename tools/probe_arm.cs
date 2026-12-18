using System;
using System.Drawing;

class ProbeArm {
    static void Main() {
        string refPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\reference_hero_uploaded.png";
        using (Bitmap bmp = new Bitmap(refPath)) {
            Console.WriteLine("Left arm scan at y=180, 200, 220, 240:");
            for (int y = 170; y <= 250; y += 15) {
                string s = "y=" + y + ": ";
                for (int x = 250; x <= 320; x += 5) {
                    Color c = bmp.GetPixel(x, y);
                    s += string.Format("({0}:{1},{2},{3}) ", x, c.R, c.G, c.B);
                }
                Console.WriteLine(s);
            }
        }
    }
}
