import React, { useContext, useEffect, useState } from 'react'
import { ArrowLeft, Weight, Heart, Swords, Shield, Sparkles, ShieldCheck, Zap } from 'lucide-react'
import { PageContext } from '../context/PageContext'

const InfoPokemon = () => {
  const {
    pokemonSeleccionado,
    setPokemonSeleccionado
  } = useContext(PageContext)
  const [pokemon, setPokemon] = useState()

  const leerInfoPokemon = async () => {
    const respuesta = await fetch(pokemonSeleccionado.url)
    const info = await respuesta.json();
    setPokemon(info)
  }
  useEffect(() => {
    leerInfoPokemon()
  }, [pokemonSeleccionado])

  const pokemonTypeColors = {
    normal: "bg-stone-400",
    fire: "bg-orange-500",
    water: "bg-blue-500",
    electric: "bg-yellow-400",
    grass: "bg-green-500",
    ice: "bg-cyan-300",
    fighting: "bg-red-700",
    poison: "bg-purple-600",
    ground: "bg-amber-600",
    flying: "bg-indigo-400",
    psychic: "bg-pink-500",
    bug: "bg-lime-500",
    rock: "bg-yellow-700",
    ghost: "bg-violet-700",
    dragon: "bg-indigo-700",
    dark: "bg-zinc-700",
    steel: "bg-slate-400",
    fairy: "bg-pink-300",
    stellar: "bg-teal-400",
    unknown: "bg-gray-500",
  };

  const infoStats = {
    "hp": { nombre: "HP", Icono: Heart, color: "bg-green-500" },
    "attack": { nombre: "Ataque", Icono: Swords, color: "bg-red-700" },
    "defense": { nombre: "Defensa", Icono: Shield, color: "bg-blue-500" },
    "special-attack": { nombre: "Ataque Especial", Icono: Sparkles, color: "bg-amber-500" },
    "special-defense": { nombre: "Defensa Especial", Icono: ShieldCheck, color: "bg-purple-600" },
    "speed": { nombre: "Velocidad", Icono: Zap, color: "bg-yellow-400" },
  }

  return (
    <div className='p-3'>
      <button
        className='flex items-center gap-2 bg-red-900 text-white px-4 py-2 rounded-full shadow hover:bg-red-800 transition duration-300'
        onClick={() => setPokemonSeleccionado(null)}>
        <ArrowLeft size={20} /> Regresar
      </button>

      {pokemon && (
        <div className='max-w-5xl mx-auto relative'>
          <div className='flex items-end justify-center gap-3 -mt-6'>
            <span className='text-red-900 font-bold text-4xl'>#{pokemon.id}</span>
            <h1 className='text-4xl font-bold capitalize text-slate-800'>{pokemon.name}</h1>
          </div>

          <div className='flex justify-center mt-2 mb-4'>
            <div className={`rounded-full w-64 h-64 flex justify-center items-center shadow-xl ${pokemonTypeColors[pokemon.types[0].type.name]}`}>
              <img
                className='w-52 h-52 object-contain drop-shadow-2xl'
                src={pokemon.sprites.other.dream_world.front_default} />
            </div>
          </div>

          <div className='max-w-xl mx-auto bg-white rounded-2xl p-5 border border-slate-200 shadow-md'>
            <h3 className='text-red-900 font-bold text-xl mb-3'>Descripción:</h3>
            <div className='flex flex-col gap-2'>
              {pokemon.stats.map((stat, i) => {
                const datos = infoStats[stat.stat.name] || { nombre: stat.stat.name, Icono: Sparkles, color: "bg-gray-500" }
                const Icono = datos.Icono
                return (
                  <div key={i} className='bg-slate-50 rounded-xl p-2.5 border border-slate-100'>
                    <div className='flex justify-between items-center mb-1'>
                      <span className='flex items-center gap-2 text-slate-600 text-sm font-semibold'>
                        <Icono size={16} /> {datos.nombre}
                      </span>
                      <span className='text-slate-800 text-sm font-bold'>{stat.base_stat}</span>
                    </div>
                    <div className='relative w-full bg-slate-200 h-2.5 rounded-full'>
                      <div
                        className={`absolute top-0 left-0 h-2.5 rounded-full ${datos.color}`}
                        style={{ width: `${Math.min(stat.base_stat / 150 * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className='hidden lg:flex flex-col gap-6 absolute top-4 right-0 w-56'>
            <div>
              <p className='text-red-900 font-bold text-xl mb-2'>Tipos:</p>
              <ul className='flex flex-wrap gap-2'>
                {pokemon.types.map((type, i) => (
                  <li key={i}
                    className={`rounded-full px-4 py-1.5 text-white text-sm text-center capitalize font-semibold shadow ${pokemonTypeColors[type.type.name]}`}
                  >{type.type.name}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className='text-red-900 font-bold text-xl mb-2'>Peso:</p>
              <div className='flex items-center gap-2'>
                <Weight size={24} className='text-red-900' />
                <span className='text-slate-800 font-bold text-xl'>{(pokemon.weight * 0.220462).toFixed(1)} lb</span>
              </div>
            </div>
          </div>

          <div className='flex lg:hidden justify-center gap-12 mt-5'>
            <div>
              <p className='text-red-900 font-bold text-xl mb-2'>Tipos:</p>
              <ul className='flex flex-wrap gap-2'>
                {pokemon.types.map((type, i) => (
                  <li key={i}
                    className={`rounded-full px-4 py-1.5 text-white text-sm text-center capitalize font-semibold shadow ${pokemonTypeColors[type.type.name]}`}
                  >{type.type.name}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className='text-red-900 font-bold text-xl mb-2'>Peso:</p>
              <div className='flex items-center gap-2'>
                <Weight size={22} className='text-red-900' />
                <span className='text-slate-800 font-bold text-lg'>{(pokemon.weight * 0.220462).toFixed(1)} lb</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default InfoPokemon