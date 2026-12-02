const Check = (msg, config) => {
	const API = msg?.payload?.cmd?.api;
	const Method = msg?.payload?.cmd?.method;
	const Props = msg?.payload?.cmdProperties;
	const NodeID = msg?.payload?.cmdProperties?.nodeId;
	const CCClass = msg?.payload?.cmdProperties?.commandClass;
	const CCCommand = msg?.payload?.cmdProperties?.method;
	const Endpoint = msg?.payload?.cmdProperties?.endpoint;
	const ValueID = msg?.payload?.cmdProperties?.valueId;
	const Value = msg?.payload?.cmdProperties?.value;
	const Args = msg?.payload?.cmdProperties?.args;

	/* Required */
	if (!API) return 'Missing payload.cmd.api';
	if (typeof API !== 'string') return 'Type payload.cmd.api must be string';
	if (!Method) return 'Missing payload.cmd.method';
	if (typeof Method !== 'string') return 'Type payload.cmd.method must be string';

	if (API === 'VALUE') {
		if (!Props) return 'Missing payload.cmdProperties';
		if (typeof Props !== 'object') return 'Type payload.cmdProperties must be object';

		if (!ValueID) return 'Missing payload.cmdProperties.valueId';
		if (typeof ValueID !== 'object') return 'Type payload.cmdProperties.valueId must be object';

		if (NodeID === undefined) {
			if (!config?.defaultNode) {
				return 'Missing payload.cmdProperties.nodeId';
			} else {
				msg.payload.cmdProperties.nodeId = config.defaultNode.includes(',')
					? config.defaultNode.split(',').map((e) => parseInt(e.trim(), 10))
					: parseInt(config.defaultNode, 10);
			}
		} else {
			if (typeof NodeID !== 'number' && !Array.isArray(NodeID)) {
				return 'Type payload.cmdProperties.nodeId must be number or array of numbers';
			}
			if (Array.isArray(NodeID) && !NodeID.every((ID) => typeof ID === 'number')) {
				return 'Type payload.cmdProperties.nodeId must be number or array of numbers';
			}
		}

		if (Method === 'setValue' && Value === undefined) return 'Missing payload.cmdProperties.value';
	}

	if (API === 'CC') {
		if (!Props) return 'Missing payload.cmdProperties';
		if (typeof Props !== 'object') return 'Type payload.cmdProperties must be object';

		if (!CCClass) return 'Missing payload.cmdProperties.commandClass';
		if (typeof CCClass !== 'number') return 'Type payload.cmdProperties.commandClass must be number';

		if (!CCCommand) return 'Missing payload.cmdProperties.method';
		if (typeof CCCommand !== 'string') return 'Type payload.cmdProperties.method must be string';

		if (NodeID === undefined) {
			if (!config?.defaultNode) {
				return 'Missing payload.cmdProperties.nodeId';
			} else {
				msg.payload.cmdProperties.nodeId = config.defaultNode.includes(',')
					? config.defaultNode.split(',').map((e) => parseInt(e.trim(), 10))
					: parseInt(config.defaultNode, 10);
			}
		} else {
			if (typeof NodeID !== 'number') {
				return 'Type payload.cmdProperties.nodeId must be number';
			}
		}

		if (Endpoint !== undefined && typeof Endpoint !== 'number') {
			return 'Type payload.cmdProperties.endpoint must be number';
		}

		if (Args !== undefined && !Array.isArray(Args)) return 'Type payload.cmdProperties.args must be array';
	}

	if (API === 'NODE') {
		if (!Props) return 'Missing payload.cmdProperties';
		if (typeof Props !== 'object') return 'Type payload.cmdProperties must be object';

		if (NodeID === undefined) return 'Missing payload.cmdProperties.nodeId';
		if (typeof NodeID !== 'number') return 'Type payload.cmdProperties.nodeId must be number';

		if (Method === 'setName' || Method === 'setLocation') {
			if (Value === undefined) return 'Missing payload.cmdProperties.value';
			if (typeof Value !== 'string') return 'Type payload.cmdProperties.value must be string';
		}
	}

	if (API === 'CONTROLLER') {
		if (Method === 'proprietaryFunction') {
			if (!Props) return 'Missing payload.cmdProperties';
			if (typeof Props !== 'object') return 'Type payload.cmdProperties must be object';

			if (Args === undefined) return 'Missing payload.cmdProperties.args';
			if (!Array.isArray(Args)) return 'Type payload.cmdProperties.args must be array';
		}

		if (Method === 'getNode') {
			if (!Props) return 'Missing payload.cmdProperties';
			if (typeof Props !== 'object') return 'Type payload.cmdProperties must be object';

			if (Args === undefined) return 'Missing payload.cmdProperties.args';
			if (!Array.isArray(Args)) return 'Type payload.cmdProperties.args must be array';

			if (Args[0] === undefined) return 'Missing payload.cmdProperties.args[0] (nodeId)';
			if (typeof Args[0] !== 'number') return 'Type payload.cmdProperties.args[0] (nodeId) must be number';
		}
	}

	if (API === 'DRIVER') {
		if (Method === 'getValueDB' && Args !== undefined) {
			if (!Array.isArray(Args)) return 'Type payload.cmdProperties.args must be array';
			if (!Args.every((ID) => typeof ID === 'number')) {
				return 'Type payload.cmdProperties.args must only contain node IDs [number]';
			}
		}
	}

	return true;
};

module.exports = { Check };
