export const IntJS = {
  "variables": {
    "frametime": performance.now(),
    "sqltable_template": [
      { "id": 1, "nome": "João", "idade": 18 },
      { "id": 2, "nome": "Maria", "idade": 18 },
      { "id": 3, "nome": "Leonardo", "idade": 18 },
      { "id": 4, "nome": "Milena", "idade": 18 },
      { "id": 5, "nome": "Pedro", "idade": 18 },
      { "id": 6, "nome": "Luciana", "idade": 18 },
      { "id": 7, "nome": "Carlos", "idade": 18 },
      { "id": 8, "nome": "Ana", "idade": 18 },
      { "id": 9, "nome": "Gabriel", "idade": 18 },
      { "id": 10, "nome": "Karina", "idade": 18 }
      ]
  },
  "about": {
    "framework_name": "IntJS",
    "language": "PTBR",
    "version": "v0.23",
    "description": "IntJS é um mini framework que permite a digitação mais rápida de JavaScript. Permite também criar funções, classes, regras e utilizar funções já criadas como reng para gerar combinações de números aleatórios com direito a customização completa, ex: reng(número de combinações, máximo, mínimo...). O IntJS surgiu como uma forma de escrever código JavaScript mais rapidamente e vem junto com funções prontas para lidar com situações simples do cotidiano.",
    "readme": `Recomendação: o arquivo "IntJS.js" deve permanecer com esse nome. Caso contrário, alguns erros podem vir à acontecer.`
  },
  "doc": {
    "n": function(tag) {
      document.title = tag;
      return;
    },
    "stats": function(required) {
      const result = [];
      if (!required || typeof required !== "string") {
        return IntJS.plog("Erro! o pacote requerido nesta função requer uma string.");
      };
      if (required.toLowerCase().includes("time")) {
        result.push(`\nHORAS: ${String(new Date().getHours()).padStart(2, "0")}:${new Date().getMinutes()}`);
      };
      if (required.toLowerCase().includes("date")) {
        result.push(`\nDATA: ${new Date().toLocaleString()}`);
      };
      return String(result);
    }
  },
  "plog": function(text, type) {
    if (type === "warn") console.warn(text);
    else if (type === "error") console.error(text);
    else if (type === "info") console.info(text);
    else console.log(text);
  },
  "sfog": function(rules) {
    if (rules) {
      return Function(`return ${IntJS.plog(rules)};`);
    } else return;
  },
  "lop": function(rules, secs, iteration) {
    let intvl = setInterval(() => { rules(); }, (secs * 1000));
    setTimeout(() => { clearInterval(intvl) }, (secs * 1000) * iteration);
  },
  "simplecalc": function(array, operator) {
    if (!array || !operator) {
     return IntJS.plog("Um ou dois valores não foram atribuídos à um valor aceitável.", "error");
    };
    if (typeof array !== "object") {
     return IntJS.plog("Erro, o valor fornecido não é um array.", "warn");
    };
    if (operator === "/" || operator === "÷" && array.includes(0)) {
     return IntJS.plog("Divisão por zero!", "warn");
    };
    array = array.map(item => {
    const str = String(item).replace(/, /g, "");
    if (!/^-?\d*\.?\d+$/.test(str)) {
      return NaN;
    };
    return parseFloat(str);
  }).filter(num => !isNaN(num));
     let result = 0;
     switch(operator) {
    case "+":
      result = array.reduce((total, num) => total + num, 0);
      break;
    case "-":
      result = array.reduce((total, num) => total - num);
      break;
    case "/":
    case "÷":
      result = array.reduce((total, num) => total / num, array[0]);
      break;
    case "*":
    case "×":
      result = array.reduce((total, num) => total * num, 1);
      break;
    case "**":
    case "^": 
      result = array.slice(1).reduce((num1, num2) => num1 ** num2, array[0]);
      break;
    case "√":
      result = (array.map(num => Math.sqrt(num))).join(", ");
      break;
    default:
      return IntJS.plog(`O operador ${operator} não é reconhecido em nosso sistema.`, "error");
  };
     return result;
  },
  "complexcalc": function(param) {
    if (!param) {
     return IntJS.plog("Um ou dois valores não foram atribuídos à um valor aceitável.", "error");
    };
    
    const normalizeExpression = (expr) => {
      let normalized = expr.replace(/÷/g, "/").replace(/×/g, "*").replace(/\s/g, "");
      
      normalized = normalized.replace(/\+{2,}/g, "+");
      normalized = normalized.replace(/\-{2}/g, "+");
      normalized = normalized.replace(/\-{3}/g, "-");
      normalized = normalized.replace(/\-{4}/g, "+");
      normalized = normalized.replace(/(\-{2})+/g, (match) => match.length % 4 === 0 ? "+" : "-");
      
      normalized = normalized.replace(/\+\-/g, "-");
      normalized = normalized.replace(/\-\+/g, "-");
      
      normalized = normalized.replace(/\*{2,}/g, "*");
      normalized = normalized.replace(/\/{2,}/g, "/");
      
      normalized = normalized.replace(/(\d)\.{2,}(\d)/g, "$1.$2");
      normalized = normalized.replace(/(\d)\.{2,}$/g, "$1");
      normalized = normalized.replace(/^\.{2,}/g, "0.");
      normalized = normalized.replace(/\.{2,}/g, ".");
      
      normalized = normalized.replace(/^[\+\-\*\/]+/, (match) => {
        if (match.includes("-")) {
          const minusCount = (match.match(/\-/g) || []).length;
          return minusCount % 2 === 1 ? "-" : "";
        }
        return "";
      });
      
      normalized = normalized.replace(/[\+\-\*\/]+$/, "");
      
      return normalized;
    };
    
    if (typeof param === "string") {
     try {
      const expression = normalizeExpression(param);
      return Function(`return ${expression}`)();
      } catch (error) {
        return IntJS.plog("Expressão inválida ou caracteres inesperados.", "error");
      };
     };
     if (Array.isArray(param)) {
      try {
       const expression = normalizeExpression(param.join(""));
       return Function(`return ${expression}`)();
      } catch (error) {
        return IntJS.plog("Expressão inválida ou caracteres inesperados.", "error");
     };
   };
   return IntJS.plog("Tipo de parâmetro não suportado", "error");
  },
  "build": function(type, data) {
    if (!data || typeof data !== "object") {
      return IntJS.plog("O valor do parâmetro DATA é inválido, pois só aceitável objetos. Veja a documentação inteira para saber como integrar os tipos de dados necessários em DATA.", "error");
    };
    switch(String(type).toLowerCase()) {
      case "draw":
      case "canvas":
        
        break;
      case "class":
        
        break;
      case "function":
      case "f":
        
        break;
      case "object":
      case "obj":
        
        break;
      case "engine":
      case "eng":
        
        break;
    };
  },
  "random": function(range, min) {
    if (range < min) [min, range] = [range, min];
    if (!range && !min) {
      return Math.floor(Math.random() * (100 + 1)) + 1;
    } else if (!range && min) {
      range = 100;
    } else if (range && !min) {
      min = 1;
    };
    return Math.floor(Math.random() * (range) + min);
  },
  "reng": function(length, range, min, type) {
    let result = [];
    for (let i=0; i<length; i++) {
      result.push(this.random(range, min));
    };
    if (!type) {
      return String(result).split(",").join(", ");
    };
    if (type.toLowerCase().includes("array")) {
      return result;
    };
  },
  "onload": function(rules, secs) {
    if (!secs) { 
      secs = 0;
    };
    if (!rules) {
      IntJS.plog("Erro! dados inválidos recebidos nesta função. Precisa conter ao menos uma instrução.", "error");
    };
    setTimeout(() => { 
      if (document.readyState === "complete") {
        rules();
      } else {
        window.addEventListener("load", rules);
      };
    }, secs * 1000);
  },
  "avg": function(array) {
    if (!array || typeof array !== "object") {
      return IntJS.plog("Erro! as informações recebidas nessa função são inválidas. Precisa ser um array.", "error");
    };
    const nums = array.filter(num => typeof num === "number" && !isNaN(num));
    if (!nums) {
      return IntJS.plog("Erro! as informações recebidas nessa função são inválidas. Precisa conter ao menos um número.", "error");
    };
    const result = nums.reduce((total, num) => total + num, 0);
    return (result / nums.length).toLocaleString({ minimumFractionDigits: 2 });
  },
  "sqltable": function(obj) {
  const defaults = {
    data: [],
    columns: [],
    border: true,
    padding: 1,
    header: true,
    showIndex: false,
    title: "",
    titleAlign: "center"
  };
  const config = { ...defaults, ...obj };
  if (!config.data || !Array.isArray(config.data)) {
    return IntJS.plog("Dados inválidos para a tabela", "error");
  };
  if (config.data.length === 0) {
    return "││ TABELA VAZIA ││";
  };
  if (config.columns.length === 0 && typeof config.data[0] === "object") {
    config.columns = Object.keys(config.data[0]);
  };
  if (config.showIndex) {
    config.columns = ["#", ...config.columns];
  };
  const columnWidths = config.columns.map(column => {
    const headerLength = String(column).length;
    const maxDataLength = Math.max(...config.data.map(row => {
      let value = "";
      if (column === "#") {
        value = String(config.data.indexOf(row) + 1);
      } else {
        value = String(row[column] || "");
      }
      return value.length;
    }));
    return Math.max(headerLength, maxDataLength) + (config.padding * 2);
  });
  const totalWidth = columnWidths.reduce((sum, width) => sum + width, 0) + config.columns.length + 1;
  const centerText = (text, width) => {
    const spaces = width - text.length;
    if (spaces <= 0) return text;
    const leftSpaces = Math.floor(spaces / 2);
    const rightSpaces = spaces - leftSpaces;
    return " ".repeat(leftSpaces) + text + " ".repeat(rightSpaces);
  };
  const createLine = (type = "middle") => {
    const chars = {
      top: "┌┬┐",
      middle: "├┼┤",
      bottom: "└┴┘",
      header: "╞╪╡"
    }[type];
    return columnWidths.map((width, index) => {
      const char = index === 0 ? chars[0] : 
                  index === columnWidths.length - 1 ? chars[2] : 
                  chars[1];
      return char + "─".repeat(width);
    }).join("") + (type === "top" ? "┐" : type === "bottom" ? "┘" : "┤");
  };
  const createRow = (cells, isHeader = false) => {
    const borderChar = isHeader ? "║" : "│";
    return cells.map((cell, index) => {
      const width = columnWidths[index];
      const padding = " ".repeat(config.padding);
      const content = String(cell).padEnd(width - (config.padding * 2));
      return borderChar + padding + content + padding;
    }).join("") + borderChar;
  };
  let table = "";
  if (config.title) {
    const alignedTitle = config.titleAlign === "center" ? centerText(config.title, totalWidth) : 
                        config.titleAlign === "right" ? config.title.padStart(totalWidth) : 
                        config.title.padEnd(totalWidth);
    if (config.border) {
      table += "╔" + "═".repeat(totalWidth - 2) + "╗\n";
      table += "║" + alignedTitle + "║\n";
      table += "╠" + "═".repeat(totalWidth - 2) + "╣\n";
    } else {
      table += alignedTitle + "\n";
      table += "─".repeat(totalWidth) + "\n";
    }
  }
  if (config.border) {
    table += createLine("top") + "\n";
  }
  if (config.header) {
    table += createRow(config.columns, true) + "\n";
    if (config.border) {
      table += createLine("header") + "\n";
    };
  };
  config.data.forEach((row, rowIndex) => {
    const cells = config.columns.map(column => {
      if (column === "#") {
        return rowIndex + 1;
      }
      return row[column] !== undefined ? row[column] : "";
    });
    table += createRow(cells) + "\n";
  });
  if (config.border) {
    table += createLine("bottom") + "\n";
  };
  return table;
  },
  "clear": function() {
    console.clear();
    return;
  },
  "test": function() {
    return IntJS.onload(() => {
  IntJS.clear();
  IntJS.doc.n(IntJS.simplecalc(IntJS.reng(10, 100, 1, "array"), "*") + " => Teste IntJS");
  IntJS.plog(`Exibindo estatísticas: ${IntJS.doc.stats("date time")}`);
  IntJS.lop(() => {
  IntJS.plog(IntJS.sqltable({
    data: IntJS.variables.sqltable_template,
    title: "TABELA SIMPLES 🧢",
    padding: 2, 
    showIndex: false
  }));
  IntJS.plog(`Hello, World! ${IntJS.complexcalc("2 + 10 - (2 × 5) - 2")}`, "info");
  IntJS.plog("2^(10) é igual a: " + IntJS.simplecalc([2, 10], "^"));
  IntJS.plog(`O resultado de ( 23 ÷ 10 - 3 + 10,7 ) é igual a ${IntJS.complexcalc([23, "/", 10, "-", 3, "+", 10.7])}`);
  IntJS.plog("Média: " + IntJS.avg(IntJS.reng(100, 1000, 1, "array")));
 }, 1, 1); 
  IntJS.sfog("Versão: " + IntJS.about.version + ` => Números aleatórios: ${IntJS.reng(10, 100, 1)}`);
}, 1);
  }
};