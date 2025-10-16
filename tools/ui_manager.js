// tools/ui_manager.js
(function() {
    'use strict';
    window.FancyBorderTools = window.FancyBorderTools || {};
    
    class UIManager {
        constructor(stateManager) {
            this.stateManager = stateManager;
            this.dom = {
                body: document.body,
                modeSimpleBtn: document.getElementById('mode-simple'),
                modeAdvancedBtn: document.getElementById('mode-advanced'),
                randomizeBtn: document.getElementById('randomize-button'), // ✅ AÑADIDO
                slidersAdvanced: document.querySelector('.sliders-advanced'),
                slidersSimple: document.querySelector('.sliders-simple'),
                shapeTypeSelector: document.getElementById('shape-type-selector'),
                radiusGroup: document.getElementById('radius-group-container'),
                superellipseGroup: document.getElementById('superellipse-group'),
                superellipseSlider: document.getElementById('superellipse-slider'),
                simpleRadiusSlider: document.getElementById('simple-radius-slider'),
                superellipseValue: document.getElementById('superellipse-value'),
                simpleRadiusValue: document.getElementById('simple-radius-value')
            };
            this._collectInputReferences();
            this._initEventListeners();
        }

        _collectInputReferences() {
            this.inputs = {
                tlh: document.getElementById('tlh'),
                tlv: document.getElementById('tlv'),
                trh: document.getElementById('trh'),
                trv: document.getElementById('trv'),
                brh: document.getElementById('brh'),
                brv: document.getElementById('brv'),
                blh: document.getElementById('blh'),
                blv: document.getElementById('blv'),
                top: document.getElementById('simple-top'),
                bottom: document.getElementById('simple-bottom'),
                left: document.getElementById('simple-left'),
                right: document.getElementById('simple-right')
            };
        }

        update(state) {
            const isRounded = state.shapeType === 'rounded' || state.shapeType === 'radius-contour';
            const isSuperellipse = state.shapeType === 'superellipse';

            // Mostrar/ocultar grupos según el tipo de forma
            if (this.dom.radiusGroup) {
                this.dom.radiusGroup.style.display = isRounded ? 'block' : 'none';
            }
            if (this.dom.superellipseGroup) {
                this.dom.superellipseGroup.style.display = isSuperellipse ? 'block' : 'none';
            }
            
            // Sincronizar selector de tipo de forma
            if (this.dom.shapeTypeSelector) {
                this.dom.shapeTypeSelector.value = state.shapeType;
            }

            // Actualizar valores de display de sliders
            if (this.dom.superellipseValue) {
                this.dom.superellipseValue.textContent = state.superellipseValue.toFixed(1);
            }
            if (this.dom.simpleRadiusValue) {
                this.dom.simpleRadiusValue.textContent = state.simpleBorderRadius;
            }

            if (isRounded) {
                const isSimple = state.mode === 'simple';
                
                // Actualizar clases del body
                this.dom.body.classList.toggle('mode-simple', isSimple);
                this.dom.body.classList.toggle('mode-advanced', !isSimple);
                
                // Actualizar botones de modo
                if (this.dom.modeSimpleBtn) {
                    this.dom.modeSimpleBtn.classList.toggle('active', isSimple);
                }
                if (this.dom.modeAdvancedBtn) {
                    this.dom.modeAdvancedBtn.classList.toggle('active', !isSimple);
                }
                
                // Mostrar/ocultar sliders según el modo
                if (this.dom.slidersAdvanced) {
                    this.dom.slidersAdvanced.style.display = !isSimple ? 'grid' : 'none';
                }
                if (this.dom.slidersSimple) {
                    this.dom.slidersSimple.style.display = isSimple ? 'grid' : 'none';
                }
                
                // Actualizar valores de inputs numéricos
                const currentRadii = isSimple ? state.simpleRadii : state.radii;
                Object.keys(currentRadii).forEach(key => {
                    if (this.inputs[key]) {
                        this.inputs[key].value = currentRadii[key];
                    }
                });
            }

            if (isSuperellipse) {
                // Sincronizar sliders de superelipse
                if (this.dom.superellipseSlider) {
                    this.dom.superellipseSlider.value = state.superellipseValue;
                }
                if (this.dom.simpleRadiusSlider) {
                    this.dom.simpleRadiusSlider.value = state.simpleBorderRadius;
                }
            }
        }

        _initEventListeners() {
            // Listeners para botones de modo
            if (this.dom.modeSimpleBtn) {
                this.dom.modeSimpleBtn.addEventListener('click', () => {
                    this.stateManager.updateState({ mode: 'simple' });
                });
            }
            
            if (this.dom.modeAdvancedBtn) {
                this.dom.modeAdvancedBtn.addEventListener('click', () => {
                    this.stateManager.updateState({ mode: 'advanced' });
                });
            }

            // ✅ LISTENER PARA BOTÓN "SORPRÉNDEME" - AÑADIDO
            if (this.dom.randomizeBtn) {
                this.dom.randomizeBtn.addEventListener('click', () => {
                    this._randomizeDesign();
                });
            }

            // Listener para selector de tipo de forma
            if (this.dom.shapeTypeSelector) {
                this.dom.shapeTypeSelector.addEventListener('change', (e) => {
                    this.stateManager.updateState({ shapeType: e.target.value });
                });
            }

            // Listeners para sliders de superelipse
            if (this.dom.superellipseSlider) {
                this.dom.superellipseSlider.addEventListener('input', (e) => {
                    this.stateManager.updateState({ 
                        superellipseValue: parseFloat(e.target.value) 
                    });
                });
            }
            
            if (this.dom.simpleRadiusSlider) {
                this.dom.simpleRadiusSlider.addEventListener('input', (e) => {
                    this.stateManager.updateState({ 
                        simpleBorderRadius: parseInt(e.target.value, 10) 
                    });
                });
            }
            
            // Listeners para inputs numéricos
            Object.values(this.inputs).forEach(input => {
                if (input) {
                    input.addEventListener('input', (e) => this._handleInputChange(e.target));
                }
            });
        }

        // ✅ FUNCIÓN DE RANDOMIZACIÓN - AÑADIDA
        _randomizeDesign() {
            const shapeTypes = ['rounded', 'radius-contour', 'superellipse'];
            const modes = ['advanced', 'simple'];
            
            const randomState = {
                shapeType: shapeTypes[Math.floor(Math.random() * shapeTypes.length)],
                superellipseValue: parseFloat((Math.random() * 10 - 5).toFixed(1)), // -5.0 to 5.0
                simpleBorderRadius: Math.floor(Math.random() * 150),
                mode: modes[Math.floor(Math.random() * modes.length)],
                radii: {
                    tlh: Math.floor(Math.random() * 100),
                    tlv: Math.floor(Math.random() * 100),
                    trh: Math.floor(Math.random() * 100),
                    trv: Math.floor(Math.random() * 100),
                    brh: Math.floor(Math.random() * 100),
                    brv: Math.floor(Math.random() * 100),
                    blh: Math.floor(Math.random() * 100),
                    blv: Math.floor(Math.random() * 100)
                },
                simpleRadii: {
                    top: Math.floor(Math.random() * 100),
                    bottom: Math.floor(Math.random() * 100),
                    left: Math.floor(Math.random() * 100),
                    right: Math.floor(Math.random() * 100)
                },
                backgroundColor: {
                    r: Math.floor(Math.random() * 255),
                    g: Math.floor(Math.random() * 255),
                    b: Math.floor(Math.random() * 255),
                    a: 1
                },
                activeDesignIndex: -1 // Resetear diseño activo
            };

            this.stateManager.updateState(randomState);
        }
        
        _handleInputChange(target) {
            const key = target.id.startsWith('simple-') ? target.id.replace('simple-', '') : target.id;
            const value = Math.max(0, Math.min(100, Number(target.value)));
            const state = this.stateManager.getState();
            let stateUpdate = {};
            
            if (state.mode === 'advanced') {
                stateUpdate = { radii: { ...state.radii, [key]: value } };
            } else {
                stateUpdate = { simpleRadii: { ...state.simpleRadii, [key]: value } };
            }
            
            this.stateManager.updateState(stateUpdate);
        }
    }

    window.FancyBorderTools.UIManager = UIManager;
})();