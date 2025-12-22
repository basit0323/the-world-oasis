import CreateCabinForm from "../features/cabins/CreateCabinForm";
import Modal from "./Modal";
import Button from "./Button";
import CabinTable from "../features/cabins/CabinTable";

function CreateCabin() {
  return (
    <Modal>
      <Modal.Open open="cabin-form">
        <div>
          <Button $size="medium" $variation="primary">
            Add new cabin
          </Button>
        </div>
      </Modal.Open>
      <Modal.Window name="cabin-form">
        <CreateCabinForm />
      </Modal.Window>
    </Modal>
  );
}

// function CreateCabin() {
//   const [isOpenModal, setIsOpenModal] = useState(false);

//   return (
//     <div>
//       <Button
//         size="medium"
//         variation="primary"
//         onClick={() => setIsOpenModal(!isOpenModal)}
//       >
//         Add new Cabin
//       </Button>

//       {isOpenModal && (
//         <Modal onClose={() => setIsOpenModal(false)}>
//           <CreateCabinForm onCloseModal={() => setIsOpenModal(false)} />
//         </Modal>
//       )}
//     </div>
//   );
// }

export default CreateCabin;
