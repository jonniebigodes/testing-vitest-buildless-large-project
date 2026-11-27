import { FormScenario } from '../Form/FormScenario';
import Colorpicker, { type ColorpickerProps } from './Colorpicker';

export default function ColorpickerExample(props: ColorpickerProps) {
  return (
    <FormScenario inverted={props.inverted} formName={props.name}>
      <Colorpicker {...props} />
    </FormScenario>
  );
}
