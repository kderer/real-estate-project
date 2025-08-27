// smartContractController.js

const Web3 = require('web3').default;

const callSmartContractReadFunction = async (req, res) => {
    const { rpcUrl, contractABI, contractAddress, methodName, methodParams } = req.body;
    try {
        const web3 = new Web3(rpcUrl);
        const contract = new web3.eth.Contract(contractABI, contractAddress);

        // Fetching the specified method
        let result;
        if (methodParams) {
            result = await contract.methods[methodName](...methodParams).call();
        } else {
            result = await contract.methods[methodName]().call();
        }

        console.log(`Smart Contract ${methodName} Result:`, result);
        res.status(200).send(result.toString());
    } catch (error) {
        console.error('Error fetching smart contract info:', error);
        res.status(500).json({ error: 'Failed to fetch smart contract info' });
    }
};

module.exports = { callSmartContractReadFunction };
