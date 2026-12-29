/* Simple localStorage based data layer.
   Each module gets its own key: e.g. "products".
   The functions follow: list, get, create, update, remove (soft‑delete for immutable modules).
*/

const DB = (() => {
    const storage = window.localStorage;

    const getKey = (module) => `pos_${module}`;

    const initModule = (module, sample) => {
        if (!storage.getItem(getKey(module))) {
            storage.setItem(getKey(module), JSON.stringify(sample));
        }
    };

    const load = (module) => {
        const raw = storage.getItem(getKey(module));
        return raw ? JSON.parse(raw) : [];
    };

    const save = (module, data) => {
        storage.setItem(getKey(module), JSON.stringify(data));
    };

    // Generic CRUD
    const list = (module) => load(module);
    const get = (module, id) => load(module).find(r => r.id === id);
    const create = (module, record) => {
        const data = load(module);
        record.id = Date.now(); // simple unique id
        data.push(record);
        save(module, data);
        return record;
    };
    const update = (module, id, changes) => {
        const data = load(module);
        const idx = data.findIndex(r => r.id === id);
        if (idx === -1) return null;
        data[idx] = {...data[idx], ...changes};
        save(module, data);
        return data[idx];
    };
    const remove = (module, id) => {
        const data = load(module);
        const idx = data.findIndex(r => r.id === id);
        if (idx === -1) return false;
        data.splice(idx,1);
        save(module, data);
        return true;
    };

    // Sample data for a few modules (others can be added similarly)
    const sampleProducts = [
        {id:1, name:"Plain T‑Shirt", brand:"Basic", category:"Apparel", unit:"pcs", price:12.99, stock:120},
        {id:2, name:"Coffee Mug", brand:"MugCo", category:"Kitchen", unit:"pcs", price:8.5, stock:45}
    ];
    const sampleUsers = [
        {id:1, name:"Owner", role:"owner"},
        {id:2, name:"Cashier", role:"cashier"}
    ];
    const sampleSales = [];

    // Initialise modules with sample data if empty
    initModule('products', sampleProducts);
    initModule('users', sampleUsers);
    initModule('sales', sampleSales);

    return {list, get, create, update, remove};
})();

// Export for app.js
window.DB = DB;