import { useEffect, useState } from 'react';

import { capitalise } from '../../../lib/strings.js';
import {
	useCreateMaterialMutation,
	useUpdateMaterialMutation,
	useDeleteMaterialMutation
} from '../../../redux/slices/api.js';
import { CREDIT_TYPES, MODELS } from '../../../utils/constants.js';
import {
	handleChange,
	checkIsLastArrayItem,
	handleAppendArrayItemClick,
	handleRemoveArrayItemClick
} from '../../utils/form.js';
import { ArrayItemActionButton, Fieldset, FieldsetComponent, FormWrapper, InputAndErrors } from '../form/index.js';

const MaterialForm = (props) => {
	const { instance, action } = props;

	const [createMaterial] = useCreateMaterialMutation();
	const [updateMaterial] = useUpdateMaterialMutation();
	const [deleteMaterial] = useDeleteMaterialMutation();

	const [name, setName] = useState(instance.name);
	const [differentiator, setDifferentiator] = useState(instance.differentiator);
	const [subtitle, setSubtitle] = useState(instance.subtitle);
	const [format, setFormat] = useState(instance.format);
	const [year, setYear] = useState(instance.year);
	const [originalVersionMaterial, setOriginalVersionMaterial] = useState(instance.originalVersionMaterial);
	const [writingCredits, setWritingCredits] = useState(instance.writingCredits);
	const [subMaterials, setSubMaterials] = useState(instance.subMaterials);
	const [settings, setSettings] = useState(instance.settings);
	const [characterGroups, setCharacterGroups] = useState(instance.characterGroups);
	const [errors, setErrors] = useState(instance.errors);

	useEffect(() => {
		setName(instance.name);
		setDifferentiator(instance.differentiator);
		setSubtitle(instance.subtitle);
		setFormat(instance.format);
		setYear(instance.year);
		setOriginalVersionMaterial(instance.originalVersionMaterial);
		setWritingCredits(instance.writingCredits);
		setSubMaterials(instance.subMaterials);
		setSettings(instance.settings);
		setCharacterGroups(instance.characterGroups);
		setErrors(instance.errors);
	}, [instance]);

	const actionableInstance = {
		model: instance.model,
		uuid: instance.uuid,
		name,
		differentiator,
		subtitle,
		format,
		year: year === '' ? '' : Number(year),
		originalVersionMaterial,
		writingCredits,
		subMaterials,
		settings,
		characterGroups
	};

	const renderWritingEntities = (entities, entitiesStatePath, fieldIdBase) => {
		return (
			<FieldsetComponent label={'Writing entities (people, companies, materials)'} isArrayItem={true}>
				{entities.map((entity, index) => {
					const statePath = entitiesStatePath.concat([index]);

					const isLastListItem = checkIsLastArrayItem(index, entities.length);

					return (
						<div className={'fieldset__module fieldset__module--nested'} key={index}>
							<ArrayItemActionButton
								isLastListItem={isLastListItem}
								handleClick={(event) =>
									isLastListItem
										? handleAppendArrayItemClick(
												writingCredits,
												setWritingCredits,
												statePath,
												event
											)
										: handleRemoveArrayItemClick(
												writingCredits,
												setWritingCredits,
												statePath,
												event
											)
								}
							/>

							<FieldsetComponent
								fieldId={[fieldIdBase, ...statePath, 'name'].join('-')}
								label={`${capitalise(entity.model)} name`}
								isArrayItem={true}
							>
								<InputAndErrors
									value={entity.name}
									errors={entity.errors.name}
									handleChange={(event) =>
										handleChange(
											writingCredits,
											setWritingCredits,
											statePath.concat(['name']),
											event
										)
									}
								/>
							</FieldsetComponent>

							<FieldsetComponent
								fieldId={[fieldIdBase, ...statePath, 'differentiator'].join('-')}
								label={'Differentiator'}
								isArrayItem={true}
							>
								<InputAndErrors
									value={entity.differentiator}
									errors={entity.errors.differentiator}
									handleChange={(event) =>
										handleChange(
											writingCredits,
											setWritingCredits,
											statePath.concat(['differentiator']),
											event
										)
									}
								/>
							</FieldsetComponent>

							<FieldsetComponent label={'Model'} isArrayItem={true}>
								<input
									id={[fieldIdBase, ...statePath, 'model', 'person'].join('-')}
									type={'radio'}
									value={MODELS.PERSON}
									checked={entity.model === MODELS.PERSON}
									onChange={(event) =>
										handleChange(
											writingCredits,
											setWritingCredits,
											statePath.concat(['model']),
											event
										)
									}
								/>
								<label htmlFor={[fieldIdBase, ...statePath, 'model', 'person'].join('-')}>
									{'Person'}
								</label>

								<input
									id={[fieldIdBase, ...statePath, 'model', 'company'].join('-')}
									type={'radio'}
									value={MODELS.COMPANY}
									checked={entity.model === MODELS.COMPANY}
									onChange={(event) =>
										handleChange(
											writingCredits,
											setWritingCredits,
											statePath.concat(['model']),
											event
										)
									}
								/>
								<label htmlFor={[fieldIdBase, ...statePath, 'model', 'company'].join('-')}>
									{'Company'}
								</label>

								<input
									id={[fieldIdBase, ...statePath, 'model', 'material'].join('-')}
									type={'radio'}
									value={MODELS.MATERIAL}
									checked={entity.model === MODELS.MATERIAL}
									onChange={(event) =>
										handleChange(
											writingCredits,
											setWritingCredits,
											statePath.concat(['model']),
											event
										)
									}
								/>
								<label htmlFor={[fieldIdBase, ...statePath, 'model', 'material'].join('-')}>
									{'Material'}
								</label>
							</FieldsetComponent>
						</div>
					);
				})}
			</FieldsetComponent>
		);
	};

	const renderWritingCredits = () => {
		return (
			<Fieldset header={'Writing credits'}>
				{writingCredits.map((writingCredit, index) => {
					const statePath = [index];

					const isLastListItem = checkIsLastArrayItem(index, writingCredits.length);

					return (
						<div className={'fieldset__module'} key={index}>
							<ArrayItemActionButton
								isLastListItem={isLastListItem}
								handleClick={(event) =>
									isLastListItem
										? handleAppendArrayItemClick(
												writingCredits,
												setWritingCredits,
												statePath,
												event
											)
										: handleRemoveArrayItemClick(
												writingCredits,
												setWritingCredits,
												statePath,
												event
											)
								}
							/>

							<FieldsetComponent
								fieldId={['writing-credits', ...statePath, 'name'].join('-')}
								label={'Credit name'}
								isArrayItem={true}
							>
								<InputAndErrors
									value={writingCredit.name}
									errors={writingCredit.errors.name}
									handleChange={(event) =>
										handleChange(
											writingCredits,
											setWritingCredits,
											statePath.concat(['name']),
											event
										)
									}
								/>
							</FieldsetComponent>

							<FieldsetComponent label={'Credit type'} isArrayItem={true}>
								<input
									id={['writing-credits', ...statePath, 'credit-type', 'direct'].join('-')}
									type={'radio'}
									value={''}
									checked={!writingCredit.creditType}
									onChange={(event) =>
										handleChange(
											writingCredits,
											setWritingCredits,
											statePath.concat(['creditType']),
											event
										)
									}
								/>
								<label htmlFor={['writing-credits', ...statePath, 'credit-type', 'direct'].join('-')}>
									{'Direct'}
								</label>

								<input
									id={[
										'writing-credits',
										...statePath,
										'credit-type',
										'non-specific-source-material'
									].join('-')}
									type={'radio'}
									value={CREDIT_TYPES.NON_SPECIFIC_SOURCE_MATERIAL}
									checked={writingCredit.creditType === CREDIT_TYPES.NON_SPECIFIC_SOURCE_MATERIAL}
									onChange={(event) =>
										handleChange(
											writingCredits,
											setWritingCredits,
											statePath.concat(['creditType']),
											event
										)
									}
								/>
								<label
									htmlFor={[
										'writing-credits',
										...statePath,
										'credit-type',
										'non-specific-source-material'
									].join('-')}
								>
									{'Non-specific source material'}
								</label>

								<input
									id={['writing-credits', ...statePath, 'credit-type', 'rights-grantor'].join('-')}
									type={'radio'}
									value={CREDIT_TYPES.RIGHTS_GRANTOR}
									checked={writingCredit.creditType === CREDIT_TYPES.RIGHTS_GRANTOR}
									onChange={(event) =>
										handleChange(
											writingCredits,
											setWritingCredits,
											statePath.concat(['creditType']),
											event
										)
									}
								/>
								<label
									htmlFor={['writing-credits', ...statePath, 'credit-type', 'rights-grantor'].join(
										'-'
									)}
								>
									{'Rights grantor'}
								</label>
							</FieldsetComponent>

							{renderWritingEntities(
								writingCredit.entities,
								statePath.concat(['entities']),
								'writing-credits'
							)}
						</div>
					);
				})}
			</Fieldset>
		);
	};

	const renderSubMaterials = () => {
		return (
			<Fieldset header={'Sub-materials'}>
				{subMaterials?.map((subMaterial, index) => {
					const statePath = [index];

					const isLastListItem = checkIsLastArrayItem(index, subMaterials.length);

					return (
						<div className={'fieldset__module'} key={index}>
							<ArrayItemActionButton
								isLastListItem={isLastListItem}
								handleClick={(event) =>
									isLastListItem
										? handleAppendArrayItemClick(subMaterials, setSubMaterials, statePath, event)
										: handleRemoveArrayItemClick(subMaterials, setSubMaterials, statePath, event)
								}
							/>

							<FieldsetComponent
								fieldId={['sub-materials', ...statePath, 'name'].join('-')}
								label={'Material name'}
								isArrayItem={true}
							>
								<InputAndErrors
									value={subMaterial.name}
									errors={subMaterial.errors.name}
									handleChange={(event) =>
										handleChange(subMaterials, setSubMaterials, statePath.concat(['name']), event)
									}
								/>
							</FieldsetComponent>

							<FieldsetComponent
								fieldId={['sub-materials', ...statePath, 'differentiator'].join('-')}
								label={'Differentiator'}
								isArrayItem={true}
							>
								<InputAndErrors
									value={subMaterial.differentiator}
									errors={subMaterial.errors.differentiator}
									handleChange={(event) =>
										handleChange(
											subMaterials,
											setSubMaterials,
											statePath.concat(['differentiator']),
											event
										)
									}
								/>
							</FieldsetComponent>
						</div>
					);
				})}
			</Fieldset>
		);
	};

	const renderSettings = () => {
		return (
			<Fieldset header={'Settings'}>
				{settings.map((setting, index) => {
					const statePath = [index];

					const isLastListItem = checkIsLastArrayItem(index, settings.length);

					return (
						<div className={'fieldset__module'} key={index}>
							<ArrayItemActionButton
								isLastListItem={isLastListItem}
								handleClick={(event) =>
									isLastListItem
										? handleAppendArrayItemClick(settings, setSettings, statePath, event)
										: handleRemoveArrayItemClick(settings, setSettings, statePath, event)
								}
							/>

							<FieldsetComponent label={'Time'} isArrayItem={true}>
								<div className={'fieldset__module fieldset__module--nested'}>
									<FieldsetComponent
										fieldId={['settings', ...statePath, 'time', 'name'].join('-')}
										label={'Name'}
										isArrayItem={true}
									>
										<InputAndErrors
											value={setting.time.name}
											errors={setting.time.errors.name}
											handleChange={(event) =>
												handleChange(
													settings,
													setSettings,
													statePath.concat(['time', 'name']),
													event
												)
											}
										/>
									</FieldsetComponent>

									<FieldsetComponent
										fieldId={['settings', ...statePath, 'time', 'differentiator'].join('-')}
										label={'Differentiator'}
										isArrayItem={true}
									>
										<InputAndErrors
											value={setting.time.differentiator}
											errors={setting.time.errors.differentiator}
											handleChange={(event) =>
												handleChange(
													settings,
													setSettings,
													statePath.concat(['time', 'differentiator']),
													event
												)
											}
										/>
									</FieldsetComponent>
								</div>
							</FieldsetComponent>

							<FieldsetComponent label={'Place'} isArrayItem={true}>
								<div className={'fieldset__module fieldset__module--nested'}>
									<FieldsetComponent
										fieldId={['settings', ...statePath, 'place', 'name'].join('-')}
										label={'Name'}
										isArrayItem={true}
									>
										<InputAndErrors
											value={setting.place.name}
											errors={setting.place.errors.name}
											handleChange={(event) =>
												handleChange(
													settings,
													setSettings,
													statePath.concat(['place', 'name']),
													event
												)
											}
										/>
									</FieldsetComponent>

									<FieldsetComponent
										fieldId={['settings', ...statePath, 'place', 'differentiator'].join('-')}
										label={'Differentiator'}
										isArrayItem={true}
									>
										<InputAndErrors
											value={setting.place.differentiator}
											errors={setting.place.errors.differentiator}
											handleChange={(event) =>
												handleChange(
													settings,
													setSettings,
													statePath.concat(['place', 'differentiator']),
													event
												)
											}
										/>
									</FieldsetComponent>
								</div>
							</FieldsetComponent>

							<FieldsetComponent label={'Locale'} isArrayItem={true}>
								<div className={'fieldset__module fieldset__module--nested'}>
									<FieldsetComponent
										fieldId={['settings', ...statePath, 'locale', 'name'].join('-')}
										label={'Name'}
										isArrayItem={true}
									>
										<InputAndErrors
											value={setting.locale.name}
											errors={setting.locale.errors.name}
											handleChange={(event) =>
												handleChange(
													settings,
													setSettings,
													statePath.concat(['locale', 'name']),
													event
												)
											}
										/>
									</FieldsetComponent>

									<FieldsetComponent
										fieldId={['settings', ...statePath, 'locale', 'differentiator'].join('-')}
										label={'Differentiator'}
										isArrayItem={true}
									>
										<InputAndErrors
											value={setting.locale.differentiator}
											errors={setting.locale.errors.differentiator}
											handleChange={(event) =>
												handleChange(
													settings,
													setSettings,
													statePath.concat(['locale', 'differentiator']),
													event
												)
											}
										/>
									</FieldsetComponent>
								</div>
							</FieldsetComponent>
						</div>
					);
				})}
			</Fieldset>
		);
	};

	const renderCharacters = (characters, charactersStatePath, fieldIdBase) => {
		return (
			<FieldsetComponent label={'Characters'} isArrayItem={true}>
				{characters.map((character, index) => {
					const statePath = charactersStatePath.concat([index]);

					const isLastListItem = checkIsLastArrayItem(index, characters.length);

					return (
						<div className={'fieldset__module fieldset__module--nested'} key={index}>
							<ArrayItemActionButton
								isLastListItem={isLastListItem}
								handleClick={(event) =>
									isLastListItem
										? handleAppendArrayItemClick(
												characterGroups,
												setCharacterGroups,
												statePath,
												event
											)
										: handleRemoveArrayItemClick(
												characterGroups,
												setCharacterGroups,
												statePath,
												event
											)
								}
							/>

							<FieldsetComponent
								fieldId={[fieldIdBase, ...statePath, 'name'].join('-')}
								label={'Character name'}
								isArrayItem={true}
							>
								<InputAndErrors
									value={character.name}
									errors={character.errors.name}
									handleChange={(event) =>
										handleChange(
											characterGroups,
											setCharacterGroups,
											statePath.concat(['name']),
											event
										)
									}
								/>
							</FieldsetComponent>

							<FieldsetComponent
								fieldId={[fieldIdBase, ...statePath, 'underlying-name'].join('-')}
								label={'Underlying name'}
								isArrayItem={true}
							>
								<InputAndErrors
									value={character.underlyingName}
									errors={character.errors.underlyingName}
									handleChange={(event) =>
										handleChange(
											characterGroups,
											setCharacterGroups,
											statePath.concat(['underlyingName']),
											event
										)
									}
								/>
							</FieldsetComponent>

							<FieldsetComponent
								fieldId={[fieldIdBase, ...statePath, 'differentiator'].join('-')}
								label={'Differentiator'}
								isArrayItem={true}
							>
								<InputAndErrors
									value={character.differentiator}
									errors={character.errors.differentiator}
									handleChange={(event) =>
										handleChange(
											characterGroups,
											setCharacterGroups,
											statePath.concat(['differentiator']),
											event
										)
									}
								/>
							</FieldsetComponent>

							<FieldsetComponent
								fieldId={[fieldIdBase, ...statePath, 'qualifier'].join('-')}
								label={'Qualifier'}
								isArrayItem={true}
							>
								<InputAndErrors
									value={character.qualifier}
									errors={character.errors.qualifier}
									handleChange={(event) =>
										handleChange(
											characterGroups,
											setCharacterGroups,
											statePath.concat(['qualifier']),
											event
										)
									}
								/>
							</FieldsetComponent>
						</div>
					);
				})}
			</FieldsetComponent>
		);
	};

	const renderCharacterGroups = () => {
		return (
			<Fieldset header={'Character groups'}>
				{characterGroups.map((characterGroup, index) => {
					const statePath = [index];

					const isLastListItem = checkIsLastArrayItem(index, characterGroups.length);

					return (
						<div className={'fieldset__module'} key={index}>
							<ArrayItemActionButton
								isLastListItem={isLastListItem}
								handleClick={(event) =>
									isLastListItem
										? handleAppendArrayItemClick(
												characterGroups,
												setCharacterGroups,
												statePath,
												event
											)
										: handleRemoveArrayItemClick(
												characterGroups,
												setCharacterGroups,
												statePath,
												event
											)
								}
							/>

							<FieldsetComponent
								fieldId={['character-groups', ...statePath, 'name'].join('-')}
								label={'Group name'}
								isArrayItem={true}
							>
								<InputAndErrors
									value={characterGroup.name}
									errors={characterGroup.errors.name}
									handleChange={(event) =>
										handleChange(
											characterGroups,
											setCharacterGroups,
											statePath.concat(['name']),
											event
										)
									}
								/>
							</FieldsetComponent>

							{renderCharacters(
								characterGroup.characters,
								statePath.concat(['characters']),
								'character-groups'
							)}
						</div>
					);
				})}
			</Fieldset>
		);
	};

	return (
		<FormWrapper
			action={action}
			instance={actionableInstance}
			createInstance={createMaterial}
			updateInstance={updateMaterial}
			deleteInstance={deleteMaterial}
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

			<Fieldset header={'Subtitle'}>
				<InputAndErrors
					value={subtitle}
					errors={errors?.subtitle}
					handleChange={(event) => handleChange(subtitle, setSubtitle, [], event)}
				/>
			</Fieldset>

			<Fieldset header={'Format'}>
				<InputAndErrors
					value={format}
					errors={errors?.format}
					handleChange={(event) => handleChange(format, setFormat, [], event)}
				/>
			</Fieldset>

			<Fieldset header={'Year'}>
				<InputAndErrors
					type={'number'}
					value={year}
					errors={errors?.year}
					handleChange={(event) => handleChange(year, setYear, [], event)}
				/>
			</Fieldset>

			<Fieldset header={'Original version material'}>
				<FieldsetComponent fieldId={'original-version-material-name'} label={'Name'}>
					<InputAndErrors
						value={originalVersionMaterial?.name}
						errors={originalVersionMaterial?.errors.name}
						handleChange={(event) =>
							handleChange(originalVersionMaterial, setOriginalVersionMaterial, ['name'], event)
						}
					/>
				</FieldsetComponent>

				<FieldsetComponent fieldId={'original-version-material-differentiator'} label={'Differentiator'}>
					<InputAndErrors
						value={originalVersionMaterial?.differentiator}
						errors={originalVersionMaterial?.errors.differentiator}
						handleChange={(event) =>
							handleChange(originalVersionMaterial, setOriginalVersionMaterial, ['differentiator'], event)
						}
					/>
				</FieldsetComponent>
			</Fieldset>

			{Boolean(writingCredits) && renderWritingCredits()}

			{Boolean(subMaterials) && renderSubMaterials()}

			{Boolean(settings) && renderSettings()}

			{Boolean(characterGroups) && renderCharacterGroups()}
		</FormWrapper>
	);
};

export default MaterialForm;
