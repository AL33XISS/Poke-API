const input = document.getElementById('searchInput');
        const grid = document.getElementById('pokemonGrid');
        const loading = document.getElementById('loading');
        const errorDiv = document.getElementById('error');

        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') searchPokemon();
        });

        async function searchPokemon() {
            const query = input.value.trim().toLowerCase();
            if (!query) return;

            showLoading();
            hideError();
            grid.innerHTML = '';

            try {
                const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${query}`);
                if (!response.ok) throw new Error('Pokémon no encontrado');
                
                const pokemon = await response.json();
                displayPokemon(pokemon);
            } catch (error) {
                showError('❌ Pokémon no encontrado. Intenta con otro nombre o número.');
            } finally {
                hideLoading();
            }
        }

        async function randomPokemon() {
            showLoading();
            hideError();
            grid.innerHTML = '';

            const randomId = Math.floor(Math.random() * 898) + 1;

            try {
                const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
                const pokemon = await response.json();
                displayPokemon(pokemon);
            } catch (error) {
                showError('❌ Error al cargar Pokémon aleatorio.');
            } finally {
                hideLoading();
            }
        }

        function displayPokemon(pokemon) {
            const card = document.createElement('div');
            card.className = 'pokemon-card';

            const types = pokemon.types.map(t => 
                `<span class="type-badge type-${t.type.name}">${t.type.name}</span>`
            ).join('');

            const stats = pokemon.stats.map(s => {
                const percentage = (s.base_stat / 255) * 100;
                return `
                    <div class="stat-bar">
                        <div class="stat-name">${s.stat.name}: ${s.base_stat}</div>
                        <div class="stat-value">
                            <div class="stat-fill" style="width: ${percentage}%"></div>
                        </div>
                    </div>
                `;
            }).join('');

            card.innerHTML = `
                <img class="pokemon-img" src="${pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}" 
                     alt="${pokemon.name}">
                <div class="pokemon-name">${pokemon.name}</div>
                <div class="pokemon-id">#${String(pokemon.id).padStart(3, '0')}</div>
                <div class="pokemon-types">${types}</div>
                <div class="pokemon-stats">${stats}</div>
            `;

            grid.appendChild(card);
        }

        function showLoading() {
            loading.classList.add('active');
        }

        function hideLoading() {
            loading.classList.remove('active');
        }

        function showError(message) {
            errorDiv.textContent = message;
            errorDiv.classList.add('active');
            setTimeout(() => errorDiv.classList.remove('active'), 3000);
        }

        function hideError() {
            errorDiv.classList.remove('active');
        }

        // Cargar un Pokémon inicial aleatorio
        window.addEventListener('load', () => {
            randomPokemon();
        });