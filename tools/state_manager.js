// tools/state_manager.js
(function() {
    'use strict';
    window.FancyBorderTools = window.FancyBorderTools || {};
    class RadiusStateManager {
        constructor() {
            this.state = {
                shapeType: 'rounded',
                superellipseValue: 1,
                simpleBorderRadius: 45,
                mode: 'advanced',
                radii: { tlh: 30, tlv: 30, trh: 70, trv: 30, brh: 70, brv: 70, blh: 30, blv: 70 },
                simpleRadii: { top: 50, bottom: 50, left: 50, right: 50 },
                backgroundColor: { r: 131, g: 58, b: 180, a: 1 },
                activeDesignIndex: -1
            };
            this._runMappingLogic();
        }
        getState() { return this.state; }
        updateState(newStatePart) {
            this.state = { ...this.state, ...newStatePart };
            if (newStatePart.radii || newStatePart.simpleRadii) this._runMappingLogic();
            this._dispatchEvent('stateChange', { state: this.state });
        }
        mapAdvancedToSimple() {
            const { radii } = this.state;
            this.state.simpleRadii = {
                top: Math.round((radii.tlh + (100 - radii.trh)) / 2),
                bottom: Math.round((radii.blh + (100 - radii.brh)) / 2),
                left: Math.round((radii.tlv + (100 - radii.blv)) / 2),
                right: Math.round((radii.trv + (100 - radii.brv)) / 2)
            };
        }
        mapSimpleToAdvanced() {
            const { simpleRadii } = this.state;
            const clamp = (v) => Math.max(0, Math.min(100, v));
            this.state.radii = {
                tlh: clamp(simpleRadii.top), tlv: clamp(simpleRadii.left),
                trh: clamp(100 - simpleRadii.top), trv: clamp(simpleRadii.right),
                brh: clamp(100 - simpleRadii.bottom), brv: clamp(100 - simpleRadii.right),
                blh: clamp(simpleRadii.bottom), blv: clamp(100 - simpleRadii.left)
            };
        }
        _runMappingLogic() {
            if (this.state.mode === 'simple') this.mapSimpleToAdvanced();
            else this.mapAdvancedToSimple();
        }
        _dispatchEvent(eventName, detail) {
            document.dispatchEvent(new CustomEvent(eventName, { detail, bubbles: true }));
        }
    }
    window.FancyBorderTools.RadiusStateManager = RadiusStateManager;
})();