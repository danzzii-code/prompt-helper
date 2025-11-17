
import type { PromptData } from '../types';

export function generateCompletePrompt(data: PromptData): string {
  const { task, context, examples, persona, format, tone } = data;

  const finalExamples = examples || '예시: [결과물에 대한 구체적인 예시를 보여주세요.]';
  const finalPersona = persona || '페르소나: [이 주제에 대한 전문가 역할을 맡아주세요.]';
  const finalFormat = format || '형식: [결과물을 마크다운을 사용하여 제목, 부제, 글머리 기호로 명확하게 구성해주세요.]';
  const finalTone = tone || '어조: [전문적이고 이해하기 쉬운 어조로 작성해주세요.]';

  const promptParts = [
    `# 지시사항`,
    `당신은 주어진 지시사항에 따라 최고의 결과물을 생성하는 AI 어시스턴트입니다. 아래에 제공되는 '과업', '맥락', '예시', '페르소나', '형식', '어조' 6가지 요소를 모두 조합하여, 사용자의 요구에 가장 부합하는 완벽한 답변을 생성해주세요.`,
    
    `\n## 1. 과업 (Task)`,
    `*   **사용자 목표:** ${task}`,
    
    `\n## 2. 맥락 (Context)`,
    `*   **배경 정보:** ${context}`,
    
    `\n## 3. 예시 (Examples)`,
    `*   **참고 스타일:** ${finalExamples}`,
    
    `\n## 4. 페르소나 (Persona)`,
    `*   **AI 역할:** ${finalPersona}`,
    
    `\n## 5. 형식 (Format)`,
    `*   **출력 구조:** ${finalFormat}`,
    
    `\n## 6. 어조 (Tone)`,
    `*   **문체:** ${finalTone}`,
    
    `\n---`,
    `\n위의 모든 지시사항을 종합하여 최종 결과물을 생성해주세요.`
  ];

  return promptParts.join('\n');
}
