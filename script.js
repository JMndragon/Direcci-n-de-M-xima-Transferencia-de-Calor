// script.js

// Funciones de Cálculo Matemático
// T(x, y, z) = 2x²y + √(yz)
function calcularGradiente(x, y, z) {
    if (y === 0 || z === 0 || y * z < 0) {
        return "Indefinido (división por cero o raíz negativa)";
    }
    
    // Vector Gradiente: ∇T = < ∂T/∂x, ∂T/∂y, ∂T/∂z >
    const dT_dx = 4 * x * y;
    const dT_dy = 2 * Math.pow(x, 2) + 0.5 * Math.sqrt(z / y);
    const dT_dz = 0.5 * Math.sqrt(y / z);
    
    return [dT_dx, dT_dy, dT_dz];
}


document.addEventListener('DOMContentLoaded', () => {
    
    const x0 = 1.5;
    const y0 = 3;
    const z0 = 2;
    const punto = `P(${x0}, ${y0}, ${z0})`;

    const gradiente = calcularGradiente(x0, y0, z0);

    // 1. Inyección de la fórmula en el div #gradiente-calculado
    let gradiente_html;
    if (typeof gradiente === 'string') {
        gradiente_html = `<p>Error de cálculo: ${gradiente}.</p>`;
    } else {
        // Usamos \\( y \\) para que MathJax interprete la fórmula correctamente
        gradiente_html = `
            <p>Matemáticamente, el Gradiente es:</p>
            <p style="font-size: 1.2em;">
                \\( \\nabla T = \\left\\langle 4xy, \quad 2x^2 + \\frac{1}{2} \\sqrt{\\frac{z}{y}}, \quad \\frac{1}{2} \\sqrt{\\frac{y}{z}} \\right\\rangle \\)
            </p>
            <p>Si medimos el calor en el punto ${punto}:</p>
            <p style="font-size: 1.2em; font-weight: bold; color: yellow;">
                \\( \\nabla T(${punto}) \\approx \\left\\langle ${gradiente[0].toFixed(2)}, \quad ${gradiente[1].toFixed(2)}, \quad ${gradiente[2].toFixed(2)} \\right\\rangle \\)
            </p>
            <p>Este vector apunta la **dirección exacta** en la que el chip se está calentando más rápido. ¡Es nuestro enemigo!</p>
        `;
    }
    document.getElementById('gradiente-calculado').innerHTML = gradiente_html;

    // 2. Inyección de la Derivada Direccional (DD)
    const dd_html = `
        <p>Para lograr la **máxima disipación de calor** (enfriamiento), el aire del ventilador (\\( \\mathbf{u} \\)) debe soplar exactamente en la dirección **opuesta** al Gradiente.</p>
        <p><strong>Regla de Oro:</strong> La dirección de máxima eficiencia del ventilador es **\\( -\\nabla T \\)**.</p>
        <p>Esto asegura que la **Derivada Direccional** (\\( D_{\\mathbf{u}}T \\)), que mide la tasa de cambio en la dirección del aire, sea lo más **negativa** posible. Un valor negativo grande significa que la temperatura está cayendo rápidamente (¡enfriamiento efectivo!).</p>
    `;
    document.getElementById('resultado-dd').innerHTML = dd_html;
    
    // 3. Avisar a MathJax que renderice el nuevo contenido
    if (window.MathJax) {
        window.MathJax.typesetPromise();
    }
});