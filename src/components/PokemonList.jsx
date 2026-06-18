import { useEffect, useState } from 'react';
import { styled } from '@linaria/react';
import getPokemon from '../api/getPokemon';

const Container = styled.main`
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    max-width: 980px;
    margin: 54px auto 0;
    padding-bottom: 100px;

	@media (max-width: 1024px) {
        flex-direction: column;
		align-items: center;
		gap: 40px;
    }

	@media (max-width: 480px) {
        padding-bottom: 40px;
    }
`;

const ChipsContainer = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 10px 6px;
`;

const Chip = styled.button`
    padding: 20px;
    border-radius: 44px;
    background: ${props => props.isSelected ? '#0d5fa8' : '#1986EC'};
    color: #FFFFFF;
    font-size: 20px;
    font-weight: 500;
    transition: all 0.2s ease;
    line-height: 100%;

    &:hover {
      transform: translateY(-2px);
    }
`;

const LoadingContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 400px;
    border-radius: 20px;
    padding: 44px;
    width: 100%;
`;

const Spinner = styled.div`
	width: 50px;
	height: 50px;
	border: 4px solid #2a2a2a;
	border-top: 4px solid #1986EC;
	border-radius: 50%;
	animation: spin 1s linear infinite;

	@keyframes spin {
		0% { transform: rotate(0deg); }
		100% { transform: rotate(360deg); }
	}
`;

const LoadingText = styled.p`
	color: #A0A0A0;
	font-size: 18px;
	margin-top: 20px;
`;

const PokemonCard = styled.div`
	box-sizing: border-box;
	display: flex;
	flex-direction: column;
	gap: 44px;
	padding: 44px 44px 16px;
	background: #000000;
	height: 500px;
	min-width: 484px;
	color: #A0A0A0;

	@media (max-width: 480px) {
        min-width: 100%;
    }
`;

const PokemonName = styled.h2`
	font-size: 48px;
	font-weight: 700;
	line-height: 100%;
`;

const PokemonImg = styled.img`
	height: 200px;
	object-fit: contain;
`;

const PokemonInfo = styled.ul`
	display: flex;
	flex-direction: column;
	gap: 7px;
	font-size: 17px;
	font-weight: 500;
`;

export default function PokemonList({ pokemons }) {
	const [selectedPokemon, setSelectedPokemon] = useState(null);
	const [loading, setLoading] = useState(true);

	const loadPokemon = async (pokemon) => {
		if (!pokemon) return;
		if (selectedPokemon?.name === pokemon.name) return;

		try {
			const result = await getPokemon(pokemon.url);
			setSelectedPokemon(result);
		} catch (error) {
			console.error('Ошибка загрузки покемона:', error);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		if (!pokemons?.length) return;
		loadPokemon(pokemons[0]);
	}, [pokemons]);

	const handleChipClick = (pokemon) => {
		loadPokemon(pokemon);
	};

	return (
		<Container>
			{loading ? (
				<LoadingContainer>
					<Spinner />
					<LoadingText>Загрузка данных...</LoadingText>
				</LoadingContainer>
			) : (
				<>
					<ChipsContainer>
						{pokemons.map((pokemon) => (
							<Chip
								key={pokemon.name}
								onClick={() => handleChipClick(pokemon)}
								isSelected={selectedPokemon?.name === pokemon.name}
							>
								{pokemon.name}
							</Chip>
						))}
					</ChipsContainer>

					<PokemonCard key={selectedPokemon.id}>
						<PokemonName>{selectedPokemon.name.charAt(0).toUpperCase() + selectedPokemon.name.slice(1)}</PokemonName>
						<PokemonImg
							src={selectedPokemon.image}
							alt={selectedPokemon.name}
						/>
						<PokemonInfo>
							<li>Снялся в 78 сериях </li>
							<li>Id: {selectedPokemon.id} </li>
							<li>height: {selectedPokemon.height}</li>
							<li>attack: 49</li>
						</PokemonInfo>
					</PokemonCard>
				</>
			)}
		</Container>
	);
}