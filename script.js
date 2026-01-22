const canvas = document.getElementById("floorPlan");
const ctx = canvas.getContext("2d");

// Outer walls
ctx.strokeRect(50, 50, 600, 350);

// Living Room
ctx.strokeRect(60, 60, 250, 150);
ctx.fillText("Living Room", 140, 140);

// Bedroom 1
ctx.strokeRect(320, 60, 200, 150);
ctx.fillText("Bedroom 1", 370, 140);

// Bedroom 2
ctx.strokeRect(60, 220, 200, 150);
ctx.fillText("Bedroom 2", 100, 300);

// Kitchen
ctx.strokeRect(270, 220, 150, 150);
ctx.fillText("Kitchen", 310, 300);

// Bathroom
ctx.strokeRect(430, 220, 120, 150);
ctx.fillText("Bathroom", 445, 300);

