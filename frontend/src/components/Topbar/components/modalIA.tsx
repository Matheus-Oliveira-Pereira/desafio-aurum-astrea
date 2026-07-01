import { useEffect, useRef } from 'react';
import type { ModalIAProps } from '../types';
import faTimes from '../../../assets/fa-times.svg';

function ModalIA({ onClose }: Readonly<ModalIAProps>) {
    const closeRef = useRef<HTMLButtonElement>(null);

    // move o foco para dentro do diálogo ao abrir
    useEffect(() => {
        closeRef.current?.focus();
    }, []);

    return (
        <div
            id="ia-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ia-modal-title"
            className="w-[326.5px] h-[184px] items-center justify-center absolute right-0 top-12
            z-10 bg-[#F1F2FF] modal-ia-border-gradient-astrea cursor-default
        ">
            <div className="flex flex-col relative w-full h-full p-[20px] gap-4">
                <button
                    ref={closeRef}
                    type="button"
                    aria-label="Fechar"
                    className="absolute top-[12px] right-[12px] cursor-pointer"
                    onClick={onClose}
                >
                    <img src={faTimes} alt="" className="h-[14px] w-auto" />
                </button>
                <div className="flex flex-col items-center text-start justify-center gap-[8px]">
                    <h2 id="ia-modal-title" className="text-[16px] font-normal text-[#202124] w-full">
                        Conheça as IAs do Astrea
                    </h2>
                    <p className="text-[14px] font-light text-gray-500 ">
                        Conte com o apoio de funcionalidades equipadas com Inteligência Artificial para agilizar e simplificar a sua rotina jurídica.
                    </p>
                </div>
                <button type="button" className="w-full h-[38px] after:bg-[#5E4ECE] rounded-lg cursor-pointer button-ia-border-gradient-astrea">
                    <span className="text-[12px] font-semibold tracking-[0.7px] text-white">
                        QUERO SABER MAIS
                    </span>
                </button>
            </div>
        </div>
    )
}

export default ModalIA;
