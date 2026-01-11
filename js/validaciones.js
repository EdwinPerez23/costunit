// =====================================================
// VALIDACIÓN GENÉRICA (entero o decimal con 2 decimales)
// =====================================================

function cleanNumber(s, mode = "decimal") 
{
    if (typeof s !== "string") s = String(s);

    // Normalizar coma -> punto, eliminar e/E y signos
    s = s.replace(/,/g, ".").replace(/[eE+\-]/g, "");
    
    // Modo entero: eliminar TODO excepto dígitos
    if (mode === "entero") 
    {
        return s.replace(/[^\d]/g, "");
    }

    // Modo decimal (similar a tu versión robusta)
    s = s.replace(/[^0-9.]/g, "");
    const firstDot = s.indexOf(".");
    if (firstDot === -1) return s;

    let intPart = s.slice(0, firstDot);
    let decPart = s.slice(firstDot + 1).replace(/\./g, "").slice(0, 2);

    if (intPart === "") intPart = "0";
    if (s.endsWith(".") && decPart === "") return intPart + ".";
    return decPart ? intPart + "." + decPart : intPart;
}

// =====================================================
// ASIGNADOR DE VALIDACIÓN A CUALQUIER INPUT
// =====================================================

function applyValidation(selector, mode = "decimal") 
{
    document.querySelectorAll(selector).forEach(input => 
    {
        
        // Bloquear e, E, +, -, etc
        input.addEventListener("keydown", ev => 
        {

            // Bloqueo de teclas en INPUTS: e/E/+/-/flechas(arriba/abajo)
            if (["e","E","+","-","ArrowUp","ArrowDown"].includes(ev.key)) 
            {
                ev.preventDefault();
                return;
            }

            // Bloquear punto y coma SOLO en modo entero
            if (mode === "entero" && (ev.key === "." || ev.key === "," || ev.key === "Decimal"))
            {
                ev.preventDefault();
                return;
            }
        });


        // Limpiar al pegar
        input.addEventListener("paste", ev => 
        {
            ev.preventDefault();
            const pasted = (ev.clipboardData || window.clipboardData).getData("text") || "";
            const cleaned = cleanNumber(pasted, mode);
            input.value = cleaned;
            input.setSelectionRange(cleaned.length, cleaned.length);
            input.dispatchEvent(new Event("input", { bubbles: true }));
        });

        // Limpiar en cada input
        input.addEventListener("input", function() 
        {
            const caret = this.selectionStart;
            const raw = this.value;
            const before = cleanNumber(raw.slice(0, caret), mode);
            const cleaned = cleanNumber(raw, mode);

            if (cleaned !== raw) 
            {
                this.value = cleaned;
                this.setSelectionRange(before.length, before.length);
            }
        });

        // Al perder foco quitar punto final en modo decimal
        if (mode === "decimal") 
        {
            input.addEventListener("blur", function() 
            {
                if (this.value.endsWith(".")) this.value = this.value.slice(0, -1);
            });
        }
    });
}

// ================================= ZONA DE USO =================================
// Aquí SOLO debes cambiar selector (#ID o .CLASE del INPUT) y el modo de validación:
// - "decimal" → usar esta palabra para números positivos con hasta 2 decimales
// - "entero"  → usar esta palabra para números positivos sin decimales
// ===============================================================================

applyValidation(".input-precio", "decimal");  // Ej: precio, monto, valor
applyValidation(".input-contenido", "decimal"); // Ej: cantidad, unidades, años