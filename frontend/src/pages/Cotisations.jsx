import Carte from '../components/ui/Carte.jsx';
import FormulaireCotisation from '../components/FormulaireCotisation.jsx';
import TableCotisations from '../components/TableCotisations.jsx';

export default function Cotisations(props) {
  return (
    <>
      <Carte titre="Nouvelle cotisation">
        <FormulaireCotisation {...props} />
      </Carte>
      <Carte titre="Derniers enregistrements">
        <TableCotisations lignes={[...props.cotisations].reverse().slice(0, 5)} />
      </Carte>
    </>
  );
}
