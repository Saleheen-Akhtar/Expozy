using System;
using System.Drawing;

class Silhouette {
    static void Main() {
        string refPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\reference_hero_uploaded.png";
        using (Bitmap bmp = new Bitmap(refPath)) {
            Console.WriteLine("Y, MinX, MaxX of person / chair");
            for (int y = 30; y < bmp.Height; y += 10) {
                int minX = -1;
                int maxX = -1;
                for (int x = 0; x < bmp.Width; x++) {
                    // How to know if (x, y) is background vs foreground?
                    // We can inspect characteristics.
                }
            }
        }
    }
}
