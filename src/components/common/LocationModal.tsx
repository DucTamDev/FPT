import { useAppContext } from '../../context/AppContext';
import { Modal } from './Modal';

export function LocationModal() {
  const { city, setCityById, cities, locationModalOpen, closeLocationModal } =
    useAppContext();

  return (
    <Modal
      open={locationModalOpen}
      onClose={closeLocationModal}
      title="Chọn vị trí lắp đặt"
      maxWidthClass="max-w-md"
    >
      <p className="mb-4 text-sm text-[#666666]">
        Vui lòng chọn tỉnh/thành phố để hiển thị giá cước và ưu đãi phù hợp theo khu vực (Nội thành HN/HCM hoặc Tỉnh &amp; Ngoại thành).
      </p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {cities.map((c) => {
          const selected = c.id === city.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setCityById(c.id);
                closeLocationModal();
              }}
              className={`flex flex-col items-start rounded-xl border p-3 text-left transition ${
                selected
                  ? 'border-[#F47920] bg-[#FFEDDB]/60 text-[#170F07]'
                  : 'border-[#E7E7E7] bg-white hover:border-[#F47920]/60'
              }`}
            >
              <span className="text-sm font-bold">{c.name}</span>
              <span className="text-xs text-[#888888]">{c.zoneLabel}</span>
            </button>
          );
        })}
      </div>
    </Modal>
  );
}
