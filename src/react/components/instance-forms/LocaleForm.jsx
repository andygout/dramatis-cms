import { useEffect, useState } from 'react';

import {
	useCreateLocaleMutation,
	useUpdateLocaleMutation,
	useDeleteLocaleMutation
} from '../../../redux/slices/api.js';
import { handleChange } from '../../utils/form.js';
import { Fieldset, FieldsetComponent, FormWrapper, InputAndErrors } from '../form/index.js';

const LocaleForm = (props) => {
	const { instance, action } = props;

	const [createLocale] = useCreateLocaleMutation();
	const [updateLocale] = useUpdateLocaleMutation();
	const [deleteLocale] = useDeleteLocaleMutation();

	const [name, setName] = useState(instance.name);
	const [differentiator, setDifferentiator] = useState(instance.differentiator);
	const [surLocale, setSurLocale] = useState(instance.surLocale);
	const [errors, setErrors] = useState(instance.errors);

	useEffect(() => {
		setName(instance.name);
		setDifferentiator(instance.differentiator);
		setSurLocale(instance.surLocale);
		setErrors(instance.errors);
	}, [instance]);

	const actionableInstance = {
		model: instance.model,
		uuid: instance.uuid,
		name,
		differentiator,
		surLocale
	};

	return (
		<FormWrapper
			action={action}
			instance={actionableInstance}
			createInstance={createLocale}
			updateInstance={updateLocale}
			deleteInstance={deleteLocale}
		>
			<Fieldset header={'Name'}>
				<InputAndErrors
					value={name}
					errors={errors?.name}
					handleChange={(event) => handleChange(name, setName, [], event)}
				/>
			</Fieldset>

			<Fieldset header={'Differentiator'}>
				<InputAndErrors
					value={differentiator}
					errors={errors?.differentiator}
					handleChange={(event) => handleChange(differentiator, setDifferentiator, [], event)}
				/>
			</Fieldset>

			<Fieldset header={'Sur-locale'}>
				<FieldsetComponent fieldId={'sur-locale-name'} label={'Name'}>
					<InputAndErrors
						value={surLocale?.name}
						errors={surLocale?.errors.name}
						handleChange={(event) => handleChange(surLocale, setSurLocale, ['name'], event)}
					/>
				</FieldsetComponent>

				<FieldsetComponent fieldId={'sur-locale-differentiator'} label={'Differentiator'}>
					<InputAndErrors
						value={surLocale?.differentiator}
						errors={surLocale?.errors.differentiator}
						handleChange={(event) => handleChange(surLocale, setSurLocale, ['differentiator'], event)}
					/>
				</FieldsetComponent>
			</Fieldset>
		</FormWrapper>
	);
};

export default LocaleForm;
