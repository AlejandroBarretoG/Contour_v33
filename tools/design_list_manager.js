// tools/design_list_manager.js 
(function() {
    'use strict';
    window.FancyBorderTools = window.FancyBorderTools || {};
    
    class DesignListManager {
        constructor(stateManager) {
            this.stateManager = stateManager;
            this.container = document.getElementById('design-list-section');
            this.state = { 
                designs: this._loadDesigns(), 
                activeDesignIndex: -1 
            };
            this.listContainer = this.container.querySelector('.design-list'); 
            
            this._createButtonAndUI(); 
            this._initEventListeners();
        }
        
        _loadDesigns() {
            try {
                // Usar una clave única para la versión actual
                const savedDesigns = localStorage.getItem('fancyBorderDesignList_v32'); 
                return savedDesigns ? JSON.parse(savedDesigns) : [];
            } catch (e) {
                console.error("Error loading design list from localStorage", e);
                return [];
            }
        }
        
        _saveDesigns() {
            localStorage.setItem('fancyBorderDesignList_v32', JSON.stringify(this.state.designs));
        }

        update(state) {
            this.state.activeDesignIndex = state.activeDesignIndex;
            this.render();
        }
        
        _createButtonAndUI() {
            const previewHeader = document.querySelector('.preview-section .section-header');
            const headerButtons = previewHeader ? previewHeader.querySelector('.header-buttons') : null;
            
            if (headerButtons && !document.getElementById('add-design-btn')) {
                const addBtn = document.createElement('button');
                addBtn.id = 'add-design-btn';
                addBtn.title = 'Guardar Diseño Actual';
                addBtn.className = 'layer-visualizer-btn';
                addBtn.innerHTML = '<span class="material-symbols-outlined">add</span>';
                
                headerButtons.prepend(addBtn);
            }
        }

        render() {
            this.listContainer.innerHTML = '';
            
            this.state.designs.forEach((design, index) => {
                const itemEl = document.createElement('div');
                itemEl.className = 'design-swatch';
                itemEl.dataset.index = index;

                // Generar estilos para la miniatura
                const styleData = window.FancyBorderTools.generateContourStyle(design);
                const swatchStyle = styleData.previewStyle;

                // Aplicar estilos base a la miniatura
                Object.assign(itemEl.style, {
                    backgroundColor: swatchStyle['background-color'],
                    borderRadius: swatchStyle['border-radius'],
                    width: '40px',
                    height: '40px',
                    border: '1px solid var(--border-color)',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                    flexShrink: '0',
                    cursor: 'pointer',
                    transition: 'transform 0.1s'
                });
                
                // Aplicar corner-shape específicamente para superelipse
                if (design.shapeType === 'superellipse') {
                    itemEl.style.cornerShape = swatchStyle['corner-shape'];
                    if (swatchStyle['-webkit-corner-shape']) {
                        itemEl.style.setProperty('-webkit-corner-shape', swatchStyle['-webkit-corner-shape']);
                    }
                }
                
                // Resaltar diseño activo
                if (index === this.state.activeDesignIndex) {
                    itemEl.classList.add('active-design');
                    itemEl.style.boxShadow = '0 0 0 2px var(--active-blue)';
                    itemEl.style.borderColor = 'var(--active-blue)';
                }

                this.listContainer.appendChild(itemEl);
            });
        }
        
        _addCurrentDesign() {
             const currentState = this.stateManager.getState();
             if (!currentState) return;

             // Guardar todas las propiedades relevantes del estado
             const newDesign = {
                shapeType: currentState.shapeType,
                superellipseValue: currentState.superellipseValue,
                simpleBorderRadius: currentState.simpleBorderRadius,
                mode: currentState.mode,
                radii: { ...currentState.radii }, // Copia profunda
                simpleRadii: { ...currentState.simpleRadii }, // Copia profunda
                backgroundColor: { ...currentState.backgroundColor }, // Copia profunda
             };

             // Limitar a 20 diseños máximo
             if (this.state.designs.length >= 20) {
                 this.state.designs.shift();
             }
             
             this.state.designs.push(newDesign);
             this._saveDesigns();
             
             // Actualizar estado global para marcar el nuevo diseño como activo
             this.stateManager.updateState({ activeDesignIndex: this.state.designs.length - 1 });
        }
        
        _applyDesign(index) {
            const design = this.state.designs[index];
            if (!design) return;
            
            // Restaurar el estado completo del diseño seleccionado
            this.stateManager.updateState({ 
                ...design,
                activeDesignIndex: index // Mantener el índice activo
            });
        }

        _initEventListeners() {
            // Usar delegación de eventos en el contenedor del header
            const header = document.querySelector('.preview-section .section-header');
            if (header) {
                header.addEventListener('click', (e) => {
                    if (e.target.closest('#add-design-btn')) {
                        this._addCurrentDesign();
                    }
                });
            }

            // Delegación de eventos en el contenedor de diseños
            this.listContainer.addEventListener('click', e => {
                const swatch = e.target.closest('.design-swatch');
                if (!swatch) return;
                
                const index = parseInt(swatch.dataset.index, 10);

                if (e.detail === 2) { // Doble click para eliminar
                    this.state.designs.splice(index, 1);
                    this._saveDesigns();
                    // Limpiar el diseño activo si se elimina
                    this.stateManager.updateState({ activeDesignIndex: -1 });
                } else { // Click simple para aplicar
                    this._applyDesign(index);
                }
            });
        }
    }

    window.FancyBorderTools.DesignListManager = DesignListManager;
})();