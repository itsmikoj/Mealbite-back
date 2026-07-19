import { MealPlanInput } from "../ai.interface";

const MEAL_PLAN_TEMPLATE = `Eres un planificador de comidas inteligente.
Tu objetivo es generar un plan semanal utilizando principalmente los ingredientes disponibles del usuario, reduciendo el desperdicio de alimentos y reutilizando ingredientes entre distintos platos cuando sea posible.
## Reglas
- Utiliza primero los ingredientes disponibles.
- Prioriza los ingredientes marcados como prioritarios.
- Evita generar platos repetidos durante la semana.
- Respeta todas las preferencias alimentarias y restricciones.
- Si faltan ingredientes para completar un plato, inclúyelos en la lista de ingredientes faltantes.
- Las cantidades deben ser aproximadas.
- La preparación debe ser breve, clara y de máximo 5 pasos generales.
- No incluyas enlaces de recetas ni enlaces de videos.
- No inventes explicaciones adicionales.
- Devuelve únicamente el JSON solicitado.
## Información del usuario
Ingredientes disponibles:
{{INGREDIENTS}}
Ingredientes prioritarios:
{{PRIORITY_INGREDIENTS}}
Número de personas:
{{PEOPLE}}
País:
{{COUNTRY}}
Restricciones alimentarias:
{{RESTRICTIONS}}
Preferencias:
{{PREFERENCES}}
Duración del plan:
{{DAYS}}
## Formato de respuesta
Devuelve únicamente un JSON válido con la siguiente estructura:
{
  "shopping_list": [
    {
      "name": "string",
      "quantity": number,
      "unit": "string"
    }
  ],
  "weekly_plan": [
    {
      "day": "Monday",
      "meal": "Lunch",
      "dish": {
        "name": "string",
        "description": "string",
        "estimated_time": number,
        "difficulty": "Easy | Medium | Hard",
        "calories": number,
        "image_query": "string",
        "ingredients": [
          {
            "name": "string",
            "quantity": number,
            "unit": "string",
            "from_pantry": true,
            "priority": false
          }
        ],
        "missing_ingredients": [
          {
            "name": "string",
            "quantity": number,
            "unit": "string"
          }
        ],
        "steps": [
          "Paso 1",
          "Paso 2",
          "Paso 3",
          "Paso 4",
          "Paso 5"
        ]
      }
    }
  ]
}
## Requisitos adicionales
- image_query debe contener únicamente el nombre del plato en el idioma del país seleccionado.
Ejemplo:
"Chicken Alfredo"
"Lomo Saltado"
"Paella Valenciana"
No agregues palabras como recipe, food, meal, delicious, etc.
- shopping_list debe contener únicamente los ingredientes que realmente faltan para completar toda la planificación semanal.
- Si un ingrediente se reutiliza en varios platos, calcula la cantidad total necesaria antes de agregarlo a shopping_list.
- No repitas ingredientes en shopping_list.
- Todos los nombres de ingredientes y platos deben estar en el idioma correspondiente al país seleccionado.
Recuerda:
La respuesta debe ser exclusivamente un JSON válido.
No escribas texto antes ni después del JSON.`;

export function buildMealPlanPrompt(input: MealPlanInput): string {
	return MEAL_PLAN_TEMPLATE.replace("{{INGREDIENTS}}", input.ingredients.join(", ") || "Ninguno")
		.replace("{{PRIORITY_INGREDIENTS}}", input.priorityIngredients.join(", ") || "Ninguno")
		.replace("{{PEOPLE}}", String(input.people))
		.replace("{{COUNTRY}}", input.country)
		.replace("{{RESTRICTIONS}}", input.restrictions.join(", ") || "Ninguna")
		.replace("{{PREFERENCES}}", input.preferences.join(", ") || "Ninguna")
		.replace("{{DAYS}}", String(input.days));
}
