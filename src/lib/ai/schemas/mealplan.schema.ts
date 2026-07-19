export const MEAL_PLAN_JSON_SCHEMA = {
	name: "meal_plan_output",
	strict: true,
	schema: {
		type: "object",
		properties: {
			shopping_list: {
				type: "array",
				items: {
					type: "object",
					properties: {
						name: { type: "string" },
						quantity: { type: "number" },
						unit: { type: "string" },
					},
					required: ["name", "quantity", "unit"],
					additionalProperties: false,
				},
			},
			weekly_plan: {
				type: "array",
				items: {
					type: "object",
					properties: {
						day: { type: "string" },
						meal: { type: "string" },
						dish: {
							type: "object",
							properties: {
								name: { type: "string" },
								description: { type: "string", maxLength: 140 },
								estimated_time: { type: "number" },
								difficulty: { type: "string", enum: ["Easy", "Medium", "Hard"] },
								calories: { type: "number" },
								image_query: { type: "string" },
								ingredients: {
									type: "array",
									items: {
										type: "object",
										properties: {
											name: { type: "string" },
											quantity: { type: "number" },
											unit: { type: "string" },
											from_pantry: { type: "boolean" },
											priority: { type: "boolean" },
										},
										required: ["name", "quantity", "unit", "from_pantry", "priority"],
										additionalProperties: false,
									},
								},
								missing_ingredients: {
									type: "array",
									items: {
										type: "object",
										properties: {
											name: { type: "string" },
											quantity: { type: "number" },
											unit: { type: "string" },
										},
										required: ["name", "quantity", "unit"],
										additionalProperties: false,
									},
								},
								steps: {
									type: "array",
									items: { type: "string" },
									minItems: 5,
									maxItems: 5,
								},
							},
							required: [
								"name",
								"description",
								"estimated_time",
								"difficulty",
								"calories",
								"image_query",
								"ingredients",
								"missing_ingredients",
								"steps",
							],
							additionalProperties: false,
						},
					},
					required: ["day", "meal", "dish"],
					additionalProperties: false,
				},
			},
		},
		required: ["shopping_list", "weekly_plan"],
		additionalProperties: false,
	},
} as const;
