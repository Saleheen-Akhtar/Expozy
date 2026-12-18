using System;
using System.Drawing;

class PrintHeadPatch {
    static void Main() {
        string refPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\reference_hero_uploaded.png";
        using (Bitmap bmp = new Bitmap(refPath)) {
            Console.WriteLine("Head patch Y from 40 to 80 (every 4 lines), X from 345 to 405 (every 5 pixels):");
            for (int y = 40; y <= 80; y += 4) {
                string line = string.Format("y={0,2}: ", y);
                for (int x = 345; x <= 405; x += 5) {
                    Color c = bmp.GetPixel(x, y);
                    // Print brightness
                    int b = (c.R + c.G + c.B) / 3;
                    line += string.Format("{0,3} ", b);
                }
                Console.WriteLine(line);
            }
        }
    }
}
