import type { JSX } from "react"

interface NewGameButtonProps {
    isGameOver: boolean,
    startNewGame: () => void
}
export default function NewGameButton({ isGameOver, startNewGame }: NewGameButtonProps)
    : JSX.Element | null {
    return (
        (isGameOver) 
        ? (
            <button
                className="new-game"
                onClick={startNewGame}
            >
                New Game
            </button>
        )
        : null
    )
}



/*
export default function NewGameButton({ isGameOver, startNewGame }:NewGameButtonProps):JSX.Element | null {
    if (!isGameOver) {
        return null
    } else {
        return (
            <button className="new-game" onClick={startNewGame}>
                New Game
            </button>
        )
    }
}
*/