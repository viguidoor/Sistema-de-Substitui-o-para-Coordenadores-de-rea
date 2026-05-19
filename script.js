    const PCAS = ["Victor", "Christianny", "Cassia", "Ana Maria"];
    const AULAS = ["1ª aula", "2ª aula", "3ª aula", "4ª aula", "5ª aula", "6ª aula", "7ª aula", "8ª aula", "9ª aula"];
    const DIAS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];
    const IGNORAR = ["", "—", "X", "x", "HA", "PCA"];

    const horarios = {
      "Ana Maria": {
        "Segunda": ["8A","PCA","PCA","HA","8A","PCA","PCA","6A","9A"],
        "Terça": ["9A","8A","8A","HA","PCA","6B","7B","HA","7A"],
        "Quarta": ["—","—","—","—","—","7B","6A","6B","9A"],
        "Quinta": ["HA","HA","8A","7B","HA","9A","PCA","6A","8A"],
        "Sexta": ["PCA","HA","8A","PCA","6A","7B","HA","6A","7A"]
      },
      "Ana Paula": {
        "Segunda": ["—","—","—","—","—","3A","HA","—","—"],
        "Terça": ["—","—","—","—","—","3A","3A","—","—"],
        "Quarta": ["—","—","—","—","—","—","—","—","—"],
        "Quinta": ["—","—","—","—","—","—","—","—","—"],
        "Sexta": ["—","—","—","—","—","—","—","—","—"]
      },
      "Andrea": {
        "Segunda": ["HA","7A","6A","HA","HA","9A","6B","3A","3A"],
        "Terça": ["1A","HA","HA","6B","HA","8A","6A","6B","1A"],
        "Quarta": ["6B","HA","8A","6B","1A","7A","3A","1A","3A"],
        "Quinta": ["HA","8A","6B","HA","6A","3A","9A","3A","1A"],
        "Sexta": ["6A","HA","1A","—","—","—","—","—","—"]
      },
      "Cassia": {
        "Segunda": ["PCA","HA","PCA","PCA","1A","8A","PCA","8A","—"],
        "Terça": ["—","1A","PCA","HA","1A","—","—","—","—"],
        "Quarta": ["1A","HA","HA","PCA","7A","1A","7A","8A","—"],
        "Quinta": ["PCA","2A","2A","PCA","7A","—","—","—","—"],
        "Sexta": ["—","—","—","—","—","—","—","—","—"]
      },
      "Christianny": {
        "Segunda": ["—","—","—","—","—","—","—","—","—"],
        "Terça": ["PCA","7A","7A","PCA","HA","—","—","—","—"],
        "Quarta": ["9A","7A","PCA","7B","9A","—","—","—","—"],
        "Quinta": ["7B","1A","1A","7A","PCA","PCA","2B","HA","HA"],
        "Sexta": ["HA","7B","HA","2B","PCA","9A","PCA","PCA","9A"]
      },
      "Eliana": {
        "Segunda": ["HA","HA","7A","8A","6A","HA","7B","7B","6B"],
        "Terça": ["—","HA","HA","6A","6B","7B","7A","6A","HA"],
        "Quarta": ["7B","8A","7A","6A","8A","—","—","—","—"],
        "Quinta": ["6A","7A","HA","HA","6B","6B","7A","7B","7B"],
        "Sexta": ["7B","6B","HA","6A","HA","7A","8A","7A","6B"]
      },
      "Estevam": {
        "Segunda": ["—","—","—","—","—","—","—","—","—"],
        "Terça": ["—","—","—","—","—","HA","HA","7A","7B"],
        "Quarta": ["—","—","—","—","—","6A","6B","7B","7A"],
        "Quinta": ["—","—","—","—","—","—","—","—","—"],
        "Sexta": ["—","—","—","—","—","—","6A","6B","—"]
      },
      "Irene": {
        "Segunda": ["—","—","HA","HA","6B","7B","7A","6B","7A"],
        "Terça": ["8A","6B","6B","3A","6A","HA","9A","1A","8A"],
        "Quarta": ["HA","7B","9A","7A","6A","—","—","—","—"],
        "Quinta": ["8A","HA","HA","1A","7B","8A","3A","6B","6A"],
        "Sexta": ["7A","9A","HA","HA","1A","HA","HA","1A","7B"]
      },
      "Ivanilda": {
        "Segunda": ["6A","HA","HA","2A","2B","7A","6B","2A","HA"],
        "Terça": ["HA","6A","6A","2A","7A","7A","HA","2B","6B"],
        "Quarta": ["2B","HA","6A","6B","HA","2B","2A","2A","6B"],
        "Quinta": ["HA","6A","6A","2A","HA","6A","HA","2A","2B"],
        "Sexta": ["2B","2B","2A","2A","6B","—","—","—","—"]
      },
      "Leila": {
        "Segunda": ["2A","3A","9A","6B","9A","HA","HA","HA","—"],
        "Terça": ["3A","HA","3A","9A","2A","9A","6B","2A","—"],
        "Quarta": ["—","—","—","—","—","—","—","—","—"],
        "Quinta": ["2A","9A","HA","9A","3A","—","—","—","—"],
        "Sexta": ["—","—","—","—","—","—","—","—","—"]
      },
      "Leonice": {
        "Segunda": ["7B","HA","1A","HA","3A","HA","2B","1A","2B"],
        "Terça": ["HA","HA","1A","HA","2B","1A","HA","3A","—"],
        "Quarta": ["2A","2A","3A","3A","6B","—","—","—","—"],
        "Quinta": ["2B","HA","7A","3A","2A","7B","1A","HA","HA"],
        "Sexta": ["2A","3A","6B","9A","7A","6B","9A","3A","1A"]
      },
      "Letícia": {
        "Segunda": ["7A","7B","2A","HA","HA","2B","2A","7A","HA"],
        "Terça": ["7A","2A","2A","7B","7B","HA","2B","—","—"],
        "Quarta": ["—","—","—","—","—","—","—","—","—"],
        "Quinta": ["—","—","—","—","—","—","—","—","—"],
        "Sexta": ["—","—","—","—","—","—","—","—","—"]
      },
      "Marco": {
        "Segunda": ["—","—","—","—","—","—","—","—","—"],
        "Terça": ["—","—","—","—","—","—","—","HA","HA"],
        "Quarta": ["—","—","—","—","—","—","—","—","—"],
        "Quinta": ["—","—","—","—","—","—","—","—","—"],
        "Sexta": ["—","—","—","—","—","—","—","—","—"]
      },
      "Milton": {
        "Segunda": ["9A","1A","HA","6B","6A","—","—","—","—"],
        "Terça": ["—","HA","HA","6A","9A","HA","6B","9A","2A"],
        "Quarta": ["—","—","—","—","—","9A","2B","2B","1A"],
        "Quinta": ["—","—","—","—","—","—","—","—","—"],
        "Sexta": ["—","—","—","—","—","HA","3A","2A","3A"]
      },
      "Pedro": {
        "Segunda": ["—","—","—","—","—","—","8A","HA","6A"],
        "Terça": ["—","—","—","—","—","—","—","—","—"],
        "Quarta": ["—","—","—","—","—","—","8A","3A","2A"],
        "Quinta": ["HA","6B","7B","6A","1A","2A","6B","HA","3A"],
        "Sexta": ["1A","8A","HA","HA","7B","—","—","—","—"]
      },
      "Rejane": {
        "Segunda": ["6B","9A","HA","6A","7B","6B","6A","HA","7B"],
        "Terça": ["6A","7B","7B","8A","HA","—","—","—","—"],
        "Quarta": ["7A","9A","6B","9A","7B","8A","7B","HA","6A"],
        "Quinta": ["HA","3A","3A","6B","HA","HA","HA","8A","7A"],
        "Sexta": ["6B","HA","HA","7B","9A","6A","7A","7B","—"]
      },
      "Rosângela": {
        "Segunda": ["6A","HA","6B","7B","HA","6A","9A","HA","2A"],
        "Terça": ["7B","HA","HA","7A","HA","2B","8A","7B","9A"],
        "Quarta": ["6A","2B","2A","2B","2A","—","—","—","—"],
        "Quinta": ["HA","6A","9A","8A","9A","2B","HA","HA","6B"],
        "Sexta": ["8A","7A","7B","7A","2A","8A","7B","9A","HA"]
      },
      "Shirley": {
        "Segunda": ["3A","2A","7B","9A","HA","1A","1A","9A","8A"],
        "Terça": ["2B","HA","HA","HA","3A","2A","2A","8A","3A"],
        "Quarta": ["—","—","—","—","—","—","—","—","—"],
        "Quinta": ["3A","7B","HA","HA","—","—","7B","2B","2A"],
        "Sexta": ["—","HA","3A","8A","HA","2B","2A","2B","2A"]
      },
      "Tays": {
        "Segunda": ["2B","6A","2B","3A","HA","2A","3A","HA","1A"],
        "Terça": ["—","—","—","—","—","—","—","—","—"],
        "Quarta": ["3A","3A","1A","—","—","—","—","—","—"],
        "Quinta": ["6B","HA","HA","HA","HA","7A","2A","7A","—"],
        "Sexta": ["3A","6A","7A","6B","3A","—","—","—","—"]
      },
      "Victor": {
        "Segunda": ["9A","8A","HA","2B","HA","—","—","—","—"],
        "Terça": ["6B","2B","HA","PCA","9A","6A","1A","PCA","6A"],
        "Quarta": ["8A","6A","2B","1A","HA","6B","PCA","6A","8A"],
        "Quinta": ["1A","PCA","PCA","PCA","HA","—","—","—","—"],
        "Sexta": ["HA","PCA","2B","HA","8A","1A","6B","PCA","6A"]
      },
      "Hiroki": {
        "Segunda": ["—","—","—","—","—","—","—","—","—"],
        "Terça": ["—","9A","9A","2B","8A","HA","HA","HA","2B"],
        "Quarta": ["HA","1A","HA","2A","2B","3A","1A","9A","2B"],
        "Quinta": ["9A","HA","HA","2B","2B","1A","8A","9A","HA"],
        "Sexta": ["9A","1A","9A","3A","2B","2A","2B","HA","8A"]
      },
      "Maria Gabriela": {
        "Segunda": ["1A","2B","3A","1A","2A","HA","HA","2B","—"],
        "Terça": ["2A","3A","—","—","—","—","—","—","—"],
        "Quarta": ["—","—","—","—","—","—","—","—","—"],
        "Quinta": ["—","—","—","—","—","—","—","—","—"],
        "Sexta": ["—","—","—","—","—","—","—","—","—"]
      },
      "Wendel": {
        "Segunda": ["HA","6B","8A","7A","7A","—","—","—","—"],
        "Terça": ["HA","HA","2B","1A","HA","—","—","—","—"],
        "Quarta": ["HA","6B","7B","8A","3A","2A","9A","7A","7B"],
        "Quinta": ["7A","2B","2B","HA","8A","HA","6A","1A","9A"],
        "Sexta": ["HA","2A","6A","1A","HA","3A","1A","8A","2B"]
      }
    };

    let resultadoAtual = [];

    function iniciar() {
      document.getElementById("data").value = new Date().toISOString().slice(0, 10);

      const select = document.getElementById("professor");
      select.innerHTML = Object.keys(horarios).map(nome => `<option>${nome}</option>`).join("");
      select.options[0].selected = true;

      document.getElementById("chipsPCA").innerHTML = PCAS.map(p => `<span class="chip">${p}</span>`).join("");

      const selectHorario = document.getElementById("professorHorario");
      if (selectHorario) {
        selectHorario.innerHTML = Object.keys(horarios).map(nome => `<option>${nome}</option>`).join("");
      }

      atualizarResumoProfessor();
      renderHorarioProfessor();
    }

    function getProfessoresSelecionados() {
      const select = document.getElementById("professor");
      return Array.from(select.selectedOptions).map(option => option.value);
    }

    function renderHorarioProfessor() {
      const professor = document.getElementById("professorHorario")?.value;
      const container = document.getElementById("horarioProfessorContainer");

      if (!professor || !container) return;

      let html = `<table>
        <thead>
          <tr>
            <th>Dia</th>
            ${AULAS.map(aula => `<th>${aula}</th>`).join("")}
          </tr>
        </thead>
        <tbody>`;

      DIAS.forEach(dia => {
        const aulasDia = horarios[professor]?.[dia] || [];
        html += `<tr>
          <th>${dia}</th>
          ${aulasDia.map(valor => {
            const texto = valor || "—";
            const classe = texto === "PCA" ? "ok" : texto === "HA" ? "warn" : texto === "—" || texto.toLowerCase() === "x" ? "no" : "";
            return `<td class="${classe}">${texto}</td>`;
          }).join("")}
        </tr>`;
      });

      html += `</tbody></table>`;
      container.innerHTML = html;
    }

    function atualizarResumoProfessor() {
      const professores = getProfessoresSelecionados();
      const dia = document.getElementById("dia").value;

      if (professores.length === 0) {
        document.getElementById("resumoProfessor").innerHTML = "Selecione um ou mais professores.";
        return;
      }

      let html = "";

      professores.forEach(professor => {
        const aulas = horarios[professor]?.[dia] || [];

        html += `<div class="box"><strong>${professor} - ${dia}</strong><br><br>`;
        html += `<div class="table-wrap"><table><thead><tr>${AULAS.map(a => `<th>${a}</th>`).join("")}</tr></thead>`;
        html += `<tbody><tr>${aulas.map(valor => `<td>${valor || "—"}</td>`).join("")}</tr></tbody></table></div>`;

        const aulasComTurma = aulas
          .map((valor, i) => ({ aula: AULAS[i], valor }))
          .filter(item => !IGNORAR.includes(item.valor));

        html += `<p class="mini"><strong>Aulas que precisam de substituição:</strong> ${aulasComTurma.length ? aulasComTurma.map(i => `${i.aula} (${i.valor})`).join(", ") : "nenhuma"}.</p>`;
        html += `</div>`;
      });

      document.getElementById("resumoProfessor").innerHTML = html;
    }

    function gerar() {
      const data = document.getElementById("data").value;
      const dia = document.getElementById("dia").value;
      const professores = getProfessoresSelecionados();
      const obs = document.getElementById("obs").value.trim();

      if (professores.length === 0) {
        alert("Selecione pelo menos um professor faltante.");
        return;
      }

      resultadoAtual = [];
      const contagemPCA = {};
      PCAS.forEach(p => contagemPCA[p] = 0);

      professores.forEach(professor => {
        const aulasProfessor = horarios[professor]?.[dia] || [];

        aulasProfessor.forEach((turma, index) => {
          if (IGNORAR.includes(turma)) return;

          const aula = AULAS[index];
          const pcasJaUsadosNestaAula = resultadoAtual
            .filter(item => item.dia === dia && item.aula === aula && item.substituto)
            .map(item => item.substituto);

          const disponiveis = PCAS.filter(pca => {
            if (pca === professor) return false;
            if (professores.includes(pca)) return false;
            if (pcasJaUsadosNestaAula.includes(pca)) return false;
            return horarios[pca]?.[dia]?.[index] === "PCA";
          });

          let substituto = "";
          let situacao = "Equipe Pedagógica";

          if (disponiveis.length > 0) {
            substituto = disponiveis.sort((a, b) => contagemPCA[a] - contagemPCA[b])[0];
            contagemPCA[substituto]++;
            situacao = "Substituição indicada";
          }

          resultadoAtual.push({
            data,
            dia,
            aula,
            turma,
            professor,
            substituto,
            situacao,
            obs
          });
        });
      });

      resultadoAtual.sort((a, b) => {
        const ia = AULAS.indexOf(a.aula);
        const ib = AULAS.indexOf(b.aula);
        if (ia !== ib) return ia - ib;
        return a.professor.localeCompare(b.professor);
      });

      renderResultado();
    }

    function renderResultado() {
      const container = document.getElementById("resultadoContainer");

      if (!resultadoAtual.length) {
        container.innerHTML = `<div class="resultado-vazio">Nenhuma substituição gerada.</div>`;
        return;
      }

      const grupos = {};
      resultadoAtual.forEach((item, index) => {
        if (!grupos[item.professor]) grupos[item.professor] = [];
        grupos[item.professor].push({ ...item, indexOriginal: index });
      });

      let html = "";

      Object.keys(grupos).forEach(professor => {
        const itens = grupos[professor];
        const info = itens[0];

        html += `
          <div class="resultado-professor">
            <div class="resultado-topo">
              <div>
                <div class="resultado-titulo">${professor}</div>
                <div class="resultado-subtitulo">
                  ${formatarData(info.data)} • ${info.dia} • ${itens.length} aula(s) para organizar
                </div>
              </div>
            </div>

            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Aula</th>
                    <th>Turma</th>
                    <th>PCA substituto</th>
                    <th>Situação</th>
                    <th>Observação</th>
                  </tr>
                </thead>
                <tbody>
        `;

        itens.forEach(item => {
          html += `
            <tr>
              <td>${item.aula}</td>
              <td>${item.turma}</td>
              <td>
                <select onchange="alterarSubstituto(${item.indexOriginal}, this.value)">
                  <option value="" ${!item.substituto ? "selected" : ""}>Equipe Pedagógica</option>
                  ${PCAS.filter(p => p !== item.professor).map(p => `
                    <option value="${p}" ${item.substituto === p ? "selected" : ""}>${p}</option>
                  `).join("")}
                </select>
              </td>
              <td>
                <span class="badge-status ${item.substituto ? "badge-ok" : "badge-equipe"}">
                  ${item.substituto ? "Indicado" : "Equipe Pedagógica"}
                </span>
              </td>
              <td>${item.obs || ""}</td>
            </tr>
          `;
        });

        html += `
                </tbody>
              </table>
            </div>
          </div>
        `;
      });

      container.innerHTML = html;
    }

    function alterarSubstituto(index, valor) {
      resultadoAtual[index].substituto = valor;
      resultadoAtual[index].situacao = valor ? "Substituição indicada manualmente" : "Equipe Pedagógica";
      renderResultado();
    }

    function limparResultado() {
      resultadoAtual = [];
      document.getElementById("resultadoContainer").innerHTML = `
        <div class="resultado-vazio">Nenhuma substituição gerada.</div>
      `;
    }

    function copiarTabela() {
      if (!resultadoAtual.length) {
        alert("Não há resultado para copiar.");
        return;
      }

      const linhas = [["Data", "Dia", "Aula", "Turma", "Professor faltante", "PCA substituto", "Situação", "Observação"]];
      resultadoAtual.forEach(i => linhas.push([formatarData(i.data), i.dia, i.aula, i.turma, i.professor, i.substituto || "Equipe Pedagógica", i.situacao, i.obs || ""]));
      const texto = linhas.map(l => l.join("	")).join("");
      navigator.clipboard.writeText(texto).then(() => alert("Tabela copiada!"));
    }

    function exportarCSV() {
      if (!resultadoAtual.length) {
        alert("Não há resultado para exportar.");
        return;
      }

      const linhas = [["Data", "Dia", "Aula", "Turma", "Professor faltante", "PCA substituto", "Situação", "Observação"]];
      resultadoAtual.forEach(i => linhas.push([formatarData(i.data), i.dia, i.aula, i.turma, i.professor, i.substituto || "Equipe Pedagógica", i.situacao, i.obs || ""]));
      const csv = linhas.map(linha => linha.map(campo => `"${String(campo).replaceAll('"', '""')}"`).join(";")).join("");
      const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "substituicoes_pca.csv";
      link.click();
    }

    function formatarData(dataISO) {
      if (!dataISO) return "";
      const [ano, mes, dia] = dataISO.split("-");
      return `${dia}/${mes}/${ano}`;
    }

    iniciar();