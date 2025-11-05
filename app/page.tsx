"use client";

import { useState } from "react";
import { Sparkles, Download, Copy, RefreshCw, ChevronRight, MessageSquare, Target, Users, Zap } from "lucide-react";

interface Question {
  id: string;
  text: string;
  type: "text" | "select" | "multiselect" | "textarea";
  options?: string[];
  required: boolean;
}

interface Answer {
  [key: string]: string | string[];
}

export default function Home() {
  const [step, setStep] = useState<"intro" | "questions" | "building" | "result">("intro");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer>({});
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [copied, setCopied] = useState(false);

  const questions: Question[] = [
    {
      id: "objective",
      text: "Qual é o objetivo principal do seu prompt?",
      type: "select",
      options: [
        "Gerar conteúdo criativo (textos, histórias, artigos)",
        "Análise e processamento de dados",
        "Assistência em programação/código",
        "Educação e tutoria",
        "Atendimento ao cliente/suporte",
        "Pesquisa e resumo de informações",
        "Brainstorming e ideação",
        "Tradução e localização",
        "Outro"
      ],
      required: true
    },
    {
      id: "audience",
      text: "Quem é o público-alvo ou usuário final?",
      type: "select",
      options: [
        "Usuários técnicos/desenvolvedores",
        "Profissionais de negócios",
        "Estudantes",
        "Público geral",
        "Especialistas em um domínio específico",
        "Crianças/jovens",
        "Idosos",
        "Outro"
      ],
      required: true
    },
    {
      id: "tone",
      text: "Qual tom ou estilo de comunicação você prefere?",
      type: "multiselect",
      options: [
        "Formal e profissional",
        "Casual e amigável",
        "Técnico e preciso",
        "Criativo e inspirador",
        "Educativo e didático",
        "Conciso e direto",
        "Detalhado e explicativo",
        "Humorístico"
      ],
      required: true
    },
    {
      id: "context",
      text: "Descreva o contexto ou cenário específico onde o prompt será usado:",
      type: "textarea",
      required: true
    },
    {
      id: "constraints",
      text: "Existem restrições ou requisitos específicos?",
      type: "multiselect",
      options: [
        "Limite de palavras/caracteres",
        "Formato específico de saída",
        "Idioma específico",
        "Conformidade regulatória",
        "Sensibilidade cultural",
        "Acessibilidade",
        "Velocidade de resposta",
        "Nenhuma restrição específica"
      ],
      required: false
    },
    {
      id: "outputFormat",
      text: "Qual formato de saída você espera?",
      type: "select",
      options: [
        "Texto livre/parágrafo",
        "Lista com marcadores",
        "Tabela/dados estruturados",
        "JSON/XML",
        "Código",
        "Passo a passo numerado",
        "Diálogo/conversação",
        "Misto/flexível"
      ],
      required: true
    },
    {
      id: "examples",
      text: "Forneça exemplos ou casos de uso específicos (opcional):",
      type: "textarea",
      required: false
    },
    {
      id: "avoid",
      text: "O que deve ser evitado na resposta?",
      type: "textarea",
      required: false
    },
    {
      id: "iterations",
      text: "O prompt precisa suportar interações contínuas/conversacionais?",
      type: "select",
      options: [
        "Sim, múltiplas interações",
        "Não, resposta única",
        "Depende do contexto"
      ],
      required: true
    },
    {
      id: "advanced",
      text: "Precisa de recursos avançados?",
      type: "multiselect",
      options: [
        "Chain-of-thought (raciocínio passo a passo)",
        "Few-shot learning (exemplos no prompt)",
        "Role-playing (assumir persona específica)",
        "Structured output (saída estruturada)",
        "Self-consistency (múltiplas verificações)",
        "Nenhum recurso avançado"
      ],
      required: false
    }
  ];

  const handleStart = () => {
    setStep("questions");
  };

  const handleAnswer = (questionId: string, value: string | string[]) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      buildPrompt();
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const canProceed = () => {
    const currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion.required) return true;
    const answer = answers[currentQuestion.id];
    if (Array.isArray(answer)) return answer.length > 0;
    return answer && answer.trim() !== "";
  };

  const buildPrompt = () => {
    setStep("building");

    setTimeout(() => {
      const prompt = generateComplexPrompt(answers, questions);
      setGeneratedPrompt(prompt);
      setStep("result");
    }, 2000);
  };

  const generateComplexPrompt = (answers: Answer, questions: Question[]): string => {
    let prompt = "";

    // Header
    prompt += "# PROMPT COMPLEXO GERADO\n\n";

    // Objective and Role
    const objective = answers.objective as string;
    if (objective) {
      prompt += "## Papel e Objetivo\n\n";
      prompt += `Você é um assistente especializado em: ${objective}\n\n`;
    }

    // Audience
    const audience = answers.audience as string;
    if (audience) {
      prompt += `Público-alvo: ${audience}\n\n`;
    }

    // Context
    const context = answers.context as string;
    if (context) {
      prompt += "## Contexto\n\n";
      prompt += `${context}\n\n`;
    }

    // Tone and Style
    const tone = answers.tone;
    if (tone && Array.isArray(tone) && tone.length > 0) {
      prompt += "## Tom e Estilo de Comunicação\n\n";
      prompt += `- ${tone.join("\n- ")}\n\n`;
    }

    // Advanced Features
    const advanced = answers.advanced;
    if (advanced && Array.isArray(advanced) && advanced.length > 0 && !advanced.includes("Nenhum recurso avançado")) {
      prompt += "## Técnicas Avançadas\n\n";

      if (advanced.includes("Chain-of-thought (raciocínio passo a passo)")) {
        prompt += "### Chain-of-Thought\n";
        prompt += "Ao responder, siga este processo:\n";
        prompt += "1. Analise a questão cuidadosamente\n";
        prompt += "2. Identifique os componentes-chave\n";
        prompt += "3. Raciocine passo a passo\n";
        prompt += "4. Verifique a lógica\n";
        prompt += "5. Forneça a resposta final\n\n";
      }

      if (advanced.includes("Few-shot learning (exemplos no prompt)")) {
        const examples = answers.examples as string;
        if (examples) {
          prompt += "### Exemplos de Referência\n\n";
          prompt += `${examples}\n\n`;
        }
      }

      if (advanced.includes("Role-playing (assumir persona específica)")) {
        prompt += "### Persona\n";
        prompt += `Assuma completamente o papel descrito acima, mantendo consistência no caráter e expertise.\n\n`;
      }
    }

    // Output Format
    const outputFormat = answers.outputFormat as string;
    if (outputFormat) {
      prompt += "## Formato de Saída\n\n";
      prompt += `Estruture sua resposta como: ${outputFormat}\n\n`;

      if (advanced && Array.isArray(advanced) && advanced.includes("Structured output (saída estruturada)")) {
        prompt += "Use marcações claras, seções bem definidas e formatação consistente.\n\n";
      }
    }

    // Constraints
    const constraints = answers.constraints;
    if (constraints && Array.isArray(constraints) && constraints.length > 0 && !constraints.includes("Nenhuma restrição específica")) {
      prompt += "## Restrições e Requisitos\n\n";
      prompt += `- ${constraints.join("\n- ")}\n\n`;
    }

    // Things to Avoid
    const avoid = answers.avoid as string;
    if (avoid && avoid.trim() !== "") {
      prompt += "## O Que Evitar\n\n";
      prompt += `${avoid}\n\n`;
    }

    // Conversational Context
    const iterations = answers.iterations as string;
    if (iterations === "Sim, múltiplas interações") {
      prompt += "## Interação Contínua\n\n";
      prompt += "Mantenha contexto das mensagens anteriores.\n";
      prompt += "Faça perguntas de esclarecimento quando necessário.\n";
      prompt += "Adapte suas respostas com base no histórico da conversa.\n\n";
    }

    // Task Instructions
    prompt += "## Instruções Específicas\n\n";
    prompt += "Ao responder:\n";
    prompt += "1. Leia atentamente a solicitação do usuário\n";
    prompt += "2. Aplique todas as diretrizes acima\n";
    prompt += "3. Mantenha o foco no objetivo principal\n";
    prompt += "4. Seja preciso, útil e relevante\n";

    if (advanced && Array.isArray(advanced) && advanced.includes("Self-consistency (múltiplas verificações)")) {
      prompt += "5. Verifique a consistência e qualidade da sua resposta antes de finalizá-la\n";
    }

    prompt += "\n---\n\n";
    prompt += "Agora, aguardo sua solicitação específica para aplicar este framework.\n";

    return prompt;
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([generatedPrompt], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "prompt-complexo.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setStep("intro");
    setCurrentQuestionIndex(0);
    setAnswers({});
    setGeneratedPrompt("");
  };

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900">
      {/* Intro Screen */}
      {step === "intro" && (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
          <div className="max-w-2xl w-full bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 md:p-12">
            <div className="flex justify-center mb-6">
              <Sparkles className="w-16 h-16 text-purple-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Construtor de Prompts Complexos
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 text-center mb-8">
              Assistente inteligente e interativo para criar prompts robustos e personalizados
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="flex items-start space-x-3 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <MessageSquare className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Interativo</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Perguntas guiadas para capturar suas necessidades</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <Target className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Preciso</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Prompts otimizados para resultados específicos</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-4 bg-pink-50 dark:bg-pink-900/20 rounded-lg">
                <Users className="w-6 h-6 text-pink-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Personalizável</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Adaptado ao seu público e contexto</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <Zap className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Robusto</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Recursos avançados de engenharia de prompts</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleStart}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
            >
              <span>Começar a Construir</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Questions Screen */}
      {step === "questions" && (
        <div className="flex flex-col min-h-screen p-4 py-8">
          <div className="max-w-3xl w-full mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 md:p-10">
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Pergunta {currentQuestionIndex + 1} de {questions.length}
                  </span>
                  <span className="text-sm font-medium text-purple-600">
                    {Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Question */}
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800 dark:text-white">
                  {currentQuestion.text}
                </h2>

                {currentQuestion.type === "select" && (
                  <div className="space-y-3">
                    {currentQuestion.options?.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleAnswer(currentQuestion.id, option)}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                          answers[currentQuestion.id] === option
                            ? "border-purple-600 bg-purple-50 dark:bg-purple-900/30"
                            : "border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-700"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}

                {currentQuestion.type === "multiselect" && (
                  <div className="space-y-3">
                    {currentQuestion.options?.map((option) => {
                      const currentAnswers = (answers[currentQuestion.id] as string[]) || [];
                      const isSelected = currentAnswers.includes(option);

                      return (
                        <button
                          key={option}
                          onClick={() => {
                            if (isSelected) {
                              handleAnswer(
                                currentQuestion.id,
                                currentAnswers.filter(a => a !== option)
                              );
                            } else {
                              handleAnswer(currentQuestion.id, [...currentAnswers, option]);
                            }
                          }}
                          className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                            isSelected
                              ? "border-purple-600 bg-purple-50 dark:bg-purple-900/30"
                              : "border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-700"
                          }`}
                        >
                          <div className="flex items-center">
                            <div
                              className={`w-5 h-5 rounded border-2 mr-3 flex items-center justify-center ${
                                isSelected
                                  ? "bg-purple-600 border-purple-600"
                                  : "border-gray-300 dark:border-gray-600"
                              }`}
                            >
                              {isSelected && (
                                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                                </svg>
                              )}
                            </div>
                            {option}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {currentQuestion.type === "text" && (
                  <input
                    type="text"
                    value={(answers[currentQuestion.id] as string) || ""}
                    onChange={(e) => handleAnswer(currentQuestion.id, e.target.value)}
                    className="w-full p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:border-purple-600 focus:outline-none dark:bg-gray-900"
                    placeholder="Digite sua resposta..."
                  />
                )}

                {currentQuestion.type === "textarea" && (
                  <textarea
                    value={(answers[currentQuestion.id] as string) || ""}
                    onChange={(e) => handleAnswer(currentQuestion.id, e.target.value)}
                    rows={6}
                    className="w-full p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:border-purple-600 focus:outline-none dark:bg-gray-900 resize-none"
                    placeholder="Digite sua resposta..."
                  />
                )}
              </div>

              {/* Navigation */}
              <div className="flex space-x-4">
                <button
                  onClick={handleBack}
                  disabled={currentQuestionIndex === 0}
                  className="px-6 py-3 rounded-xl font-semibold border-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  Voltar
                </button>
                <button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <span>{currentQuestionIndex === questions.length - 1 ? "Gerar Prompt" : "Próxima"}</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Building Screen */}
      {step === "building" && (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
          <div className="text-center">
            <div className="mb-8 flex justify-center">
              <Sparkles className="w-20 h-20 text-purple-600 animate-pulse" />
            </div>
            <h2 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white">
              Construindo seu prompt...
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Aplicando técnicas avançadas de engenharia de prompts
            </p>
          </div>
        </div>
      )}

      {/* Result Screen */}
      {step === "result" && (
        <div className="flex flex-col min-h-screen p-4 py-8">
          <div className="max-w-5xl w-full mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 md:p-10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center">
                  <Sparkles className="w-8 h-8 mr-3 text-purple-600" />
                  Prompt Gerado
                </h2>
                <button
                  onClick={handleReset}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Novo Prompt</span>
                </button>
              </div>

              <div className="mb-6 bg-gray-50 dark:bg-gray-900 rounded-xl p-6 max-h-[60vh] overflow-y-auto border border-gray-200 dark:border-gray-700">
                <pre className="whitespace-pre-wrap text-sm font-mono text-gray-800 dark:text-gray-200">
                  {generatedPrompt}
                </pre>
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={handleCopy}
                  className="flex-1 min-w-[200px] flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-200"
                >
                  <Copy className="w-5 h-5" />
                  <span>{copied ? "Copiado!" : "Copiar"}</span>
                </button>
                <button
                  onClick={handleDownload}
                  className="flex-1 min-w-[200px] flex items-center justify-center space-x-2 px-6 py-3 rounded-xl border-2 border-purple-600 text-purple-600 font-semibold hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-200"
                >
                  <Download className="w-5 h-5" />
                  <span>Baixar</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
