const FormattedJson = (props) => {
	return <pre className="preformatted-text">{JSON.stringify(props.data, null, 4)}</pre>;
};

export default FormattedJson;
