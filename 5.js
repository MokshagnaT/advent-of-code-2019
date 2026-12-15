const breakOpCode = (program, ip, parameterModes) => {
    const opCode = String(program[ip]);
    if (opCode.length <= 2) {
        return {
            instruction: program[ip],
            parameters: {
                1: program[program[ip + 1]],
                2: program[program[ip + 2]],
            },
        };
    }
    const instruction = Number(opCode.slice(2));
    // let [modeOf2, modeOf1] = opCode;
    const modeOf1 = opCode.at(-3) === undefined ? 0 : opCode.at(-3);
    const modeOf2 = opCode.at(-4) === undefined ? 0 : opCode.at(-4);
    // console.log(modeOf1, modeOf2);

    console.log(modeOf1, modeOf2, opCode, ip);

    const parameters = {
        1: parameterModes[modeOf1](program, ip + 1),
        2: parameterModes[modeOf2](program, ip + 2),
    };
    return { instruction, parameters };
};

const add = ({ program, ip, ...machine }, parameter) => {
    program[program[ip + 3]] = parameter[1] + parameter[2];
    machine.ip = ip + 4;
    return { program, ip, ...machine };
};

const multiply = ({ program, ip, ...machine }, parameter) => {
    program[program[ip + 3]] = parameter[1] * parameter[2];
    machine.ip = ip + 4;

    return { program, ip, ...machine };
};

const storeInput = ({ program, ip, input, ...machine }) => {
    program[program[ip + 1]] = input;
    machine.ip = ip + 2;

    return { program, ip, ...machine };
};

const output = ({ program, ip, ...machine }) => {
    machine.output = program[program[ip + 1]];
    machine.ip = ip + 2;
    console.log(machine.output);

    return { program, ip, ...machine };

    // machine.state = "halted";
};

const jumpIfTrue = ({ program, ip, ...machine }, parameter) => {
    machine.ip = parameter[1] !== 0 ? program[ip + 2] : ip + 3;
    return { program, ip, ...machine };
};

const jumpIfFalse = ({ program, ip, ...machine }, parameter) => {
    machine.ip = parameter[1] === 0 ? program[ip + 2] : ip + 3;
    return { program, ip, ...machine };
};

const lessThan = ({ program, ip, ...machine }, parameter) => {
    program[program[ip + 3]] = parameter[1] < parameter[2] ? 1 : 0;
    machine.ip = ip + 4;

    return { program, ip, ...machine };
};

const equals = ({ program, ip, ...machine }, parameter) => {
    program[program[ip + 3]] = parameter[1] === parameter[2] ? 1 : 0;
    machine.ip = ip + 4;

    return { program, ip, ...machine };
};

const halt = ({ ...machine }) => {
    machine.state = "halted";
    return machine;
};

const positionMode = (program, pos) => {
    return program[program[pos]];
};

const immediateMode = (program, pos) => {
    return program[pos];
};

const runProgram = ([...program], input) => {
    let machine = {
        state: "running",
        program,
        ip: 0,
        input,
        output: "default",
    };

    const instructions = {
        1: add,
        2: multiply,
        3: storeInput,
        4: output,
        5: jumpIfTrue,
        6: jumpIfFalse,
        7: lessThan,
        8: equals,
        99: halt,
    };

    const parameterModes = { 0: positionMode, 1: immediateMode };

    while (machine.state === "running") {
        // console.log(1);
        const { instruction, parameters } = breakOpCode(
            machine.program,
            machine.ip,
            parameterModes,
        );

        machine = instructions[instruction](machine, parameters);
    }
    return machine.output;
};

const program = [
    3, 225, 1, 225, 6, 6, 1100, 1, 238, 225, 104, 0, 1101, 72, 36, 225, 1101,
    87, 26, 225, 2, 144, 13, 224, 101, -1872, 224, 224, 4, 224, 102, 8, 223,
    223, 1001, 224, 2, 224, 1, 223, 224, 223, 1102, 66, 61, 225, 1102, 25, 49,
    224, 101, -1225, 224, 224, 4, 224, 1002, 223, 8, 223, 1001, 224, 5, 224, 1,
    223, 224, 223, 1101, 35, 77, 224, 101, -112, 224, 224, 4, 224, 102, 8, 223,
    223, 1001, 224, 2, 224, 1, 223, 224, 223, 1002, 195, 30, 224, 1001, 224,
    -2550, 224, 4, 224, 1002, 223, 8, 223, 1001, 224, 1, 224, 1, 224, 223, 223,
    1102, 30, 44, 225, 1102, 24, 21, 225, 1, 170, 117, 224, 101, -46, 224, 224,
    4, 224, 1002, 223, 8, 223, 101, 5, 224, 224, 1, 224, 223, 223, 1102, 63, 26,
    225, 102, 74, 114, 224, 1001, 224, -3256, 224, 4, 224, 102, 8, 223, 223,
    1001, 224, 3, 224, 1, 224, 223, 223, 1101, 58, 22, 225, 101, 13, 17, 224,
    101, -100, 224, 224, 4, 224, 1002, 223, 8, 223, 101, 6, 224, 224, 1, 224,
    223, 223, 1101, 85, 18, 225, 1001, 44, 7, 224, 101, -68, 224, 224, 4, 224,
    102, 8, 223, 223, 1001, 224, 5, 224, 1, 223, 224, 223, 4, 223, 99, 0, 0, 0,
    677, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1105, 0, 99999, 1105, 227, 247, 1105,
    1, 99999, 1005, 227, 99999, 1005, 0, 256, 1105, 1, 99999, 1106, 227, 99999,
    1106, 0, 265, 1105, 1, 99999, 1006, 0, 99999, 1006, 227, 274, 1105, 1,
    99999, 1105, 1, 280, 1105, 1, 99999, 1, 225, 225, 225, 1101, 294, 0, 0, 105,
    1, 0, 1105, 1, 99999, 1106, 0, 300, 1105, 1, 99999, 1, 225, 225, 225, 1101,
    314, 0, 0, 106, 0, 0, 1105, 1, 99999, 7, 677, 226, 224, 102, 2, 223, 223,
    1005, 224, 329, 101, 1, 223, 223, 8, 677, 226, 224, 1002, 223, 2, 223, 1005,
    224, 344, 1001, 223, 1, 223, 1107, 677, 677, 224, 102, 2, 223, 223, 1005,
    224, 359, 1001, 223, 1, 223, 1107, 226, 677, 224, 102, 2, 223, 223, 1005,
    224, 374, 101, 1, 223, 223, 7, 226, 677, 224, 102, 2, 223, 223, 1005, 224,
    389, 101, 1, 223, 223, 8, 226, 677, 224, 1002, 223, 2, 223, 1005, 224, 404,
    101, 1, 223, 223, 1008, 226, 677, 224, 1002, 223, 2, 223, 1005, 224, 419,
    1001, 223, 1, 223, 107, 677, 677, 224, 102, 2, 223, 223, 1005, 224, 434,
    101, 1, 223, 223, 1108, 677, 226, 224, 1002, 223, 2, 223, 1006, 224, 449,
    101, 1, 223, 223, 1108, 677, 677, 224, 102, 2, 223, 223, 1006, 224, 464,
    101, 1, 223, 223, 1007, 677, 226, 224, 102, 2, 223, 223, 1006, 224, 479,
    101, 1, 223, 223, 1008, 226, 226, 224, 102, 2, 223, 223, 1006, 224, 494,
    101, 1, 223, 223, 108, 226, 226, 224, 1002, 223, 2, 223, 1006, 224, 509,
    101, 1, 223, 223, 107, 226, 226, 224, 102, 2, 223, 223, 1006, 224, 524, 101,
    1, 223, 223, 1107, 677, 226, 224, 102, 2, 223, 223, 1005, 224, 539, 1001,
    223, 1, 223, 108, 226, 677, 224, 1002, 223, 2, 223, 1005, 224, 554, 101, 1,
    223, 223, 1007, 226, 226, 224, 102, 2, 223, 223, 1005, 224, 569, 101, 1,
    223, 223, 8, 226, 226, 224, 102, 2, 223, 223, 1006, 224, 584, 101, 1, 223,
    223, 1008, 677, 677, 224, 1002, 223, 2, 223, 1005, 224, 599, 1001, 223, 1,
    223, 107, 226, 677, 224, 1002, 223, 2, 223, 1005, 224, 614, 1001, 223, 1,
    223, 1108, 226, 677, 224, 102, 2, 223, 223, 1006, 224, 629, 101, 1, 223,
    223, 7, 677, 677, 224, 1002, 223, 2, 223, 1005, 224, 644, 1001, 223, 1, 223,
    108, 677, 677, 224, 102, 2, 223, 223, 1005, 224, 659, 101, 1, 223, 223,
    1007, 677, 677, 224, 102, 2, 223, 223, 1006, 224, 674, 101, 1, 223, 223, 4,
    223, 99, 226,
];

console.log(runProgram(program, 5));
