import { Modal } from './Modal'

export function RulesModal({ onClose }: { onClose: () => void }) {
  return (
    <Modal
      title="Forumo taisyklės"
      onClose={onClose}
      footer={
        <button type="button" className="button button--primary" onClick={onClose}>
          Supratau
        </button>
      }
    >
      <div className="prose">
        <p>D&amp;D Forumas – vieta dalytis kūryba ir padėti vieni kitiems prie žaidimų stalo.</p>
        <ol>
          <li>Būk mandagus: kritikuok idėjas, ne žmones.</li>
          <li>Rašyk į tinkamą kategoriją. Naujų kategorijų reikia prašyti administratoriaus.</li>
          <li>Homebrew kūrinyje nurodyk lygį, retumą ir balanso pastabas.</li>
          <li>Žymėk spoilerius, jei aptarinėji išleistus nuotykių modulius.</li>
          <li>Nekopijuok oficialių knygų teksto – rašyk savais žodžiais.</li>
        </ol>
        <h3>Rolės</h3>
        <ul>
          <li><strong>Narys</strong> rašo įrašus ir komentarus, taiso savo turinį.</li>
          <li><strong>Moderatorius</strong> gali taisyti ir šalinti bet kurį įrašą ar komentarą.</li>
          <li><strong>Administratorius</strong> valdo kategorijas ir naudotojus.</li>
        </ul>
      </div>
    </Modal>
  )
}
