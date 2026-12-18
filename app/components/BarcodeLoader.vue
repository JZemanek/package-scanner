<template>
    <div class="barcode-loader" role="status">
        <svg viewBox="0 0 200 110" aria-hidden="true">
            <!-- Rohy skeneru -->
            <path
                class="scanner-frame"
                d="M10 30 V15 Q10 10 15 10 H35
                   M165 10 H185 Q190 10 190 15 V30
                   M190 80 V95 Q190 100 185 100 H165
                   M35 100 H15 Q10 100 10 95 V80"
            />

            <!-- Čárový kód -->
            <g class="barcode">
                <path stroke-width="2"
                    d="M30 25V85 M42 25V85 M65 25V85
                       M80 25V85 M105 25V85 M120 25V85
                       M145 25V85 M170 25V85" />

                <path stroke-width="4"
                    d="M36 25V85 M50 25V85 M72 25V85
                       M94 25V85 M112 25V85 M138 25V85
                       M160 25V85" />

                <path stroke-width="7"
                    d="M58 25V85 M87 25V85
                       M129 25V85 M152 25V85" />
            </g>

            <!-- Pohybující se paprsek -->
            <line
                class="scanner-laser"
                x1="5" y1="20"
                x2="195" y2="20"
            />
        </svg>

        <p>Ověřuji zásilku...</p>
    </div>
</template>

<script setup lang="ts">

</script>

<style scoped>
.barcode-loader {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;

    --scanner-color: var(--color-primary);
}

.barcode-loader svg {
    width: 200px;
    max-width: 100%;
    overflow: visible;
}

.scanner-frame {
    fill: none;
    stroke: var(--scanner-color);
    stroke-width: 3;
    stroke-linecap: round;
}

.barcode {
    stroke: #000000;
}

.scanner-laser {
    stroke: var(--scanner-color);
    stroke-width: 3;
    stroke-linecap: round;

    filter: drop-shadow(0 0 4px var(--scanner-color));

    animation: scanning 1.5s ease-in-out infinite alternate;
}

@keyframes scanning {
    from {
        transform: translateY(0);
    }

    to {
        transform: translateY(70px);
    }
}

@media (prefers-reduced-motion: reduce) {
    .scanner-laser {
        animation: none;
        transform: translateY(35px);
    }
}
</style>