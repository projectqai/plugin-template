import { attach, create, EntityChange, EntityFilterSchema, ListEntitiesRequestSchema } from "@projectqai/proto/device";

await attach({
	id: "my-plugin.service",
	label: "My Plugin",
	controller: "my-plugin",
	device: { category: "Custom" },

	run: async (client, config, signal) => {
		const stream = client.watchEntities(
			create(ListEntitiesRequestSchema, {
				filter: create(EntityFilterSchema, {}),
				behaviour: { maxRateHz: 1 },
			}),
			{ signal },
		);

		for await (const event of stream) {
			if (!event.entity) continue;

			console.log(
				event.t === EntityChange.EntityChangeUpdated ? "updated" : "other",
				event.entity.id,
				event.entity.label,
			);
		}
	},
});
