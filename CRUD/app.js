const registros = [];
let siguienteId = 1;

function crear(datos) {
	const registro = { id: siguienteId++, ...datos };
	registros.push(registro);
	return registro;
}

function listar() {
	return [...registros];
}

function buscarPorId(id) {
	return registros.find((registro) => registro.id === id) ?? null;
}

function actualizar(id, cambios) {
	const registro = buscarPorId(id);
	if (!registro) return null;

	Object.assign(registro, cambios);
	return registro;
}

function eliminar(id) {
	const indice = registros.findIndex((registro) => registro.id === id);
	if (indice === -1) return false;

	registros.splice(indice, 1);
	return true;
}

module.exports = {
	crear,
	listar,
	buscarPorId,
	actualizar,
	eliminar,
};
