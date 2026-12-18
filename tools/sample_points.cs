using System;
using System.Drawing;

class SuitSample {
    static void Main() {
        string refPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\reference_hero_uploaded.png";
        using (Bitmap bmp = new Bitmap(refPath)) {
            Console.WriteLine("--- Suit & Model Samples ---");
            // Head
            Print(bmp, "Hair Top", 374, 50);
            Print(bmp, "Hair Left", 355, 70);
            Print(bmp, "Hair Right", 395, 70);
            Print(bmp, "Forehead", 374, 75);
            Print(bmp, "Nose", 374, 85);
            Print(bmp, "Chin", 374, 105);
            Print(bmp, "Neck", 374, 120);
            
            // Collar & Shirt
            Print(bmp, "Shirt Collar Left", 360, 135);
            Print(bmp, "Shirt V-neck open", 374, 140);
            Print(bmp, "Shirt chest", 374, 160);

            // Jacket
            Print(bmp, "Left Shoulder Top", 310, 135);
            Print(bmp, "Left Shoulder Outer", 275, 160);
            Print(bmp, "Left Arm Outer", 270, 200);
            Print(bmp, "Left Sleeve Cuff", 280, 245);
            Print(bmp, "Left Hand on Lap", 320, 235);
            
            Print(bmp, "Right Shoulder Top", 435, 140);
            Print(bmp, "Right Shoulder Outer", 470, 165);
            Print(bmp, "Right Arm Outer", 480, 200);
            Print(bmp, "Right Sleeve Cuff", 450, 245);
            Print(bmp, "Right Hand on Knee", 430, 240);
            
            // Chair
            Print(bmp, "Chair Backrest Left Chrome", 295, 180);
            Print(bmp, "Chair Backrest Right Chrome", 440, 190);
            Print(bmp, "Chair Cushion Edge Under Thighs", 368, 265);
            Print(bmp, "Chair Chrome Front Bar", 368, 275);
            Print(bmp, "Chair Leg Front Left", 318, 330);
            Print(bmp, "Chair Leg Front Right", 423, 330);
            Print(bmp, "Chair Leg Back Left", 345, 330);
            Print(bmp, "Chair Leg Back Right", 395, 330);

            // Trousers
            Print(bmp, "Trousers Left Thigh", 320, 280);
            Print(bmp, "Trousers Left Knee", 295, 320);
            Print(bmp, "Trousers Left Shin", 290, 360);
            Print(bmp, "Trousers Right Thigh", 430, 280);
            Print(bmp, "Trousers Right Knee", 460, 320);
            Print(bmp, "Trousers Right Shin", 480, 360);

            // Socks & Shoes
            Print(bmp, "Left Sock", 285, 375);
            Print(bmp, "Left Shoe Vamp", 275, 390);
            Print(bmp, "Left Shoe Toe", 235, 405);
            Print(bmp, "Right Sock", 475, 375);
            Print(bmp, "Right Shoe Vamp", 490, 390);
            Print(bmp, "Right Shoe Toe", 525, 405);

            // Open space under chair
            Print(bmp, "Under Chair Space (Center)", 370, 320);
            Print(bmp, "Under Chair Space (Lower)", 370, 350);
            Print(bmp, "Floor between feet", 370, 395);
        }
    }

    static void Print(Bitmap bmp, string label, int x, int y) {
        Color c = bmp.GetPixel(x, y);
        Console.WriteLine(string.Format("{0,-32} ({1,3},{2,3}) -> RGB({3,3},{4,3},{5,3})", label, x, y, c.R, c.G, c.B));
    }
}
