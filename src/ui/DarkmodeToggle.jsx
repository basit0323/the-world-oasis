import { useDarkmode } from "../context/DarkmodeContext";
import { HiOutlineSun, HiOutlineMoon } from "react-icons/hi2";

import ButtonIcon from "./ButtonIcon";

function DarkmodeToggle() {
  const { isDarkmode, handleDarkmode } = useDarkmode();

  return (
    <ButtonIcon onClick={handleDarkmode}>
      {isDarkmode ? <HiOutlineSun /> : <HiOutlineMoon />}
    </ButtonIcon>
  );
}

export default DarkmodeToggle;
