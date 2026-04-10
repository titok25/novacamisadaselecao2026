/**
 * PersonalizationModal - Modal para personalizar camisa com nome e número
 * Supreme Sports Replica
 */
import { useState } from "react";
import { X } from "lucide-react";

interface PersonalizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (name: string, number: string) => void;
  productPrice: number;
}

export default function PersonalizationModal({
  isOpen,
  onClose,
  onConfirm,
  productPrice,
}: PersonalizationModalProps) {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [errors, setErrors] = useState<{ name?: string; number?: string }>({});

  const validateForm = () => {
    const newErrors: { name?: string; number?: string } = {};

    if (!name.trim()) {
      newErrors.name = "Digite o nome para personalizar";
    } else if (name.length > 20) {
      newErrors.name = "O nome não pode ter mais de 20 caracteres";
    }

    if (!number.trim()) {
      newErrors.number = "Digite o número para personalizar";
    } else if (!/^\d+$/.test(number)) {
      newErrors.number = "O número deve conter apenas dígitos";
    } else if (number.length > 2) {
      newErrors.number = "O número não pode ter mais de 2 dígitos";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleConfirm = () => {
    if (validateForm()) {
      onConfirm(name, number);
      setName("");
      setNumber("");
      setErrors({});
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Personalizar Camisa</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Preview da personalização */}
        <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-lg p-6 mb-6 text-center text-white">
          <p className="text-sm text-blue-200 mb-2">Pré-visualização:</p>
          <div className="text-4xl font-black mb-2">
            {name || "NOME"}
          </div>
          <div className="text-6xl font-black">
            {number || "00"}
          </div>
          <p className="text-xs text-blue-200 mt-3">Seu nome e número na camisa</p>
        </div>

        {/* Campos de entrada */}
        <div className="space-y-4 mb-6">
          {/* Campo Nome */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nome (máx. 20 caracteres)
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value.toUpperCase().slice(0, 20));
                if (errors.name) setErrors({ ...errors, name: undefined });
              }}
              placeholder="Ex: NEYMAR"
              className={`w-full px-4 py-2.5 border-2 rounded-lg font-semibold text-center text-lg transition-all ${
                errors.name
                  ? "border-red-500 bg-red-50"
                  : "border-gray-300 hover:border-green-400 focus:border-green-600"
              } outline-none`}
              maxLength={20}
            />
            {errors.name && (
              <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                ⚠️ {errors.name}
              </p>
            )}
            <p className="text-xs text-gray-500 mt-1">
              {name.length}/20 caracteres
            </p>
          </div>

          {/* Campo Número */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Número (máx. 2 dígitos)
            </label>
            <input
              type="text"
              value={number}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "").slice(0, 2);
                setNumber(val);
                if (errors.number) setErrors({ ...errors, number: undefined });
              }}
              placeholder="Ex: 10"
              className={`w-full px-4 py-2.5 border-2 rounded-lg font-bold text-center text-3xl transition-all ${
                errors.number
                  ? "border-red-500 bg-red-50"
                  : "border-gray-300 hover:border-green-400 focus:border-green-600"
              } outline-none`}
              maxLength={2}
            />
            {errors.number && (
              <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                ⚠️ {errors.number}
              </p>
            )}
            <p className="text-xs text-gray-500 mt-1">
              {number.length}/2 dígitos
            </p>
          </div>
        </div>

        {/* Informações */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-6">
          <p className="text-sm text-green-800 font-medium">
            💚 Adicional de <strong>R$ 30,00</strong> pela personalização
          </p>
          <p className="text-xs text-green-700 mt-1">
            Será adicionado ao preço do produto
          </p>
        </div>

        {/* Botões */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleConfirm}
            className="flex-1 px-4 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors active:scale-[0.98]"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}
