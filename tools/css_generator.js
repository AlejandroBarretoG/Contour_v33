// tools/css_generator.js
(function() {
    'use strict';
    window.FancyBorderTools = window.FancyBorderTools || {};
    const getRgbaString = (c) => `rgba(${c.r}, ${c.g}, ${c.b}, ${c.a})`;

    function generateContourStyle(state) {
        const validated = { ...state,
            superellipseValue: Math.max(-5, Math.min(5, state.superellipseValue || 1)),
            simpleBorderRadius: Math.max(0, Math.min(150, state.simpleBorderRadius || 45))
        };
        const { shapeType, radii, backgroundColor, superellipseValue, simpleBorderRadius } = validated;
        let finalCssProperty = '';
        let styleForPreview = {
            'background-color': getRgbaString(backgroundColor),
            'border-radius': '0', 'clip-path': 'none', 'corner-shape': 'initial', '-webkit-corner-shape': 'initial'
        };
        const radiusCssValue = `${radii.tlh}% ${radii.trh}% ${radii.brh}% ${radii.blh}% / ${radii.tlv}% ${radii.trv}% ${radii.brv}% ${radii.blv}%`;

        switch (shapeType) {
            case 'rounded':
            case 'radius-contour':
                const rVal = shapeType === 'radius-contour' ? `${radii.tlh}% ${radii.trh}% ${radii.brh}% ${radii.blh}%` : radiusCssValue;
                finalCssProperty = `border-radius: ${rVal};`;
                styleForPreview['border-radius'] = rVal;
                break;
            case 'superellipse':
                const seValue = `superellipse(${superellipseValue})`;
                finalCssProperty = `border-radius: ${simpleBorderRadius}px;\ncorner-shape: ${seValue};\n-webkit-corner-shape: ${seValue};`;
                styleForPreview['border-radius'] = `${simpleBorderRadius}px`;
                styleForPreview['corner-shape'] = seValue;
                styleForPreview['-webkit-corner-shape'] = seValue;
                break;
            default:
                 finalCssProperty = `border-radius: ${radiusCssValue};`;
                 styleForPreview['border-radius'] = radiusCssValue;
        }
        return { 'cssString': finalCssProperty, 'previewStyle': styleForPreview };
    }
    window.FancyBorderTools.generateContourStyle = generateContourStyle;
})();