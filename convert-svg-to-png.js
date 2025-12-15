const { Resvg } = require('@resvg/resvg-js');
const fs = require('fs');
const path = require('path');

// Read the SVG file
const svgPath = path.join(__dirname, 'logo.svg');
const svgContent = fs.readFileSync(svgPath, 'utf-8');

// Convert to PNG in different sizes
const sizes = [200, 400, 800, 1200];

sizes.forEach(size => {
    try {
        // Create PNG renderer options
        const opts = {
            fitTo: {
                mode: 'width',
                value: size,
            },
            font: {
                loadSystemFonts: true,
            },
        };

        // Render SVG to PNG
        const resvg = new Resvg(svgContent, opts);
        const pngData = resvg.render();
        const pngBuffer = pngData.asPng();
        
        // Save PNG file
        const outputPath = path.join(__dirname, `logo-${size}x${size}.png`);
        fs.writeFileSync(outputPath, pngBuffer);
        
        console.log(`✓ Created logo-${size}x${size}.png`);
    } catch (error) {
        console.error(`Error creating ${size}x${size} PNG:`, error.message);
    }
});

console.log('\nConversion complete!');

