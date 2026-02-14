import Confetti from "react-confetti"
import type {JSX} from 'react'

interface ConfettiContainer {
    isGameWon : boolean
}

export default function ConfettiContainer( props : ConfettiContainer): JSX.Element | null {
    if (!props.isGameWon) {
        return null
    }
    else {
        return (
            <Confetti
                recycle={false}
                numberOfPieces={1000}
            />
        )
    }
}
