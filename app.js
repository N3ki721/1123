// Данные документов
let documentsData = [
    {
        "Номер документа": "АВК-001",
        "Тип документа": "Акт входного контроля",
        "Наименование работ/материалов": "Арматура А500С д.12мм - 2,5т",
        "Дата создания": "15.08.2025",
        "Подрядчик": "Подписано",
        "Технадзор заказчика": "Подписано",
        "Авторский надзор": "Подписано",
        "Строительный контроль": "Подписано",
        "Статус": "Завершен",
        "Срок согласования": "20.08.2025",
        "Примечания": "Согласовано в срок"
    },
    {
        "Номер документа": "АСР-045",
        "Тип документа": "Акт скрытых работ",
        "Наименование работ/материалов": "Устройство армирования фундамента Ф-1",
        "Дата создания": "18.08.2025",
        "Подрядчик": "Подписано",
        "Технадзор заказчика": "Подписано",
        "Авторский надзор": "Подписано",
        "Строительный контроль": "Подписано",
        "Статус": "Завершен",
        "Срок согласования": "23.08.2025",
        "Примечания": "Согласовано в срок"
    },
    {
        "Номер документа": "ИС-012",
        "Тип документа": "Исполнительная схема",
        "Наименование работ/материалов": "Прокладка кабеля ВВГ 3х2.5",
        "Дата создания": "20.08.2025",
        "Подрядчик": "Подписано",
        "Технадзор заказчика": "На согласовании",
        "Авторский надзор": "Замечания",
        "Строительный контроль": "Подписано",
        "Статус": "Замечания АН",
        "Срок согласования": "25.08.2025",
        "Примечания": "Замечания по размерам кабеля"
    },
    {
        "Номер документа": "АВК-002",
        "Тип документа": "Акт входного контроля",
        "Наименование работ/материалов": "Бетон В25 - 45м³",
        "Дата создания": "22.08.2025",
        "Подрядчик": "Подписано",
        "Технадзор заказчика": "Подписано",
        "Авторский надзор": "На согласовании",
        "Строительный контроль": "На согласовании",
        "Статус": "На согласовании",
        "Срок согласования": "27.08.2025",
        "Примечания": ""
    },
    {
        "Номер документа": "АСР-046",
        "Тип документа": "Акт скрытых работ",
        "Наименование работ/материалов": "Бетонирование фундамента Ф-1",
        "Дата создания": "25.08.2025",
        "Подрядчик": "Подписано",
        "Технадзор заказчика": "На согласовании",
        "Авторский надзор": "Замечания",
        "Строительный контроль": "На согласовании",
        "Статус": "Замечания АН",
        "Срок согласования": "30.08.2025",
        "Примечания": "Требуется исправление схемы"
    },
    {
        "Номер документа": "ИС-013",
        "Тип документа": "Исполнительная схема",
        "Наименование работ/материалов": "Монтаж трубопровода ХВС",
        "Дата создания": "26.08.2025",
        "Подрядчик": "Подписано",
        "Технадзор заказчика": "Подписано",
        "Авторский надзор": "Подписано",
        "Строительный контроль": "Подписано",
        "Статус": "Завершен",
        "Срок согласования": "31.08.2025",
        "Примечания": "Согласовано в срок"
    },
    {
        "Номер документа": "АВК-003",
        "Тип документа": "Акт входного контроля",
        "Наименование работ/материалов": "Плиты перекрытия ПК 60.15-8",
        "Дата создания": "27.08.2025",
        "Подрядчик": "Подписано",
        "Технадзор заказчика": "На согласовании",
        "Авторский надзор": "Не направлено",
        "Строительный контроль": "Не направлено",
        "Статус": "На согласовании",
        "Срок согласования": "02.09.2025",
        "Примечания": ""
    },
    {
        "Номер документа": "АСР-047",
        "Тип документа": "Акт скрытых работ",
        "Наименование работ/материалов": "Монтаж плит перекрытия 1-го этажа",
        "Дата создания": "28.08.2025",
        "Подрядчик": "В работе",
        "Технадзор заказчика": "Не направлено",
        "Авторский надзор": "Не направлено",
        "Строительный контроль": "Не направлено",
        "Статус": "В работе подрядчика",
        "Срок согласования": "03.09.2025",
        "Примечания": ""
    },
    {
        "Номер документа": "ИС-014",
        "Тип документа": "Исполнительная схема",
        "Наименование работ/материалов": "Устройство кровли",
        "Дата создания": "29.08.2025",
        "Подрядчик": "Создан",
        "Технадзор заказчика": "Не направлено",
        "Авторский надзор": "Не направлено",
        "Строительный контроль": "Не направлено",
        "Статус": "В работе подрядчика",
        "Срок согласования": "04.09.2025",
        "Примечания": ""
    },
    {
        "Номер документа": "АВК-004",
        "Тип документа": "Акт входного контроля",
        "Наименование работ/материалов": "Утеплитель минвата 50мм - 120м²",
        "Дата создания": "30.08.2025",
        "Подрядчик": "Создан",
        "Технадзор заказчика": "Не направлено",
        "Авторский надзор": "Не направлено",
        "Строительный контроль": "Не направлено",
        "Статус": "В работе подрядчика",
        "Срок согласования": "05.09.2025",
        "Примечания": "Поступление материалов ожидается 02.09.2025"
    }
];

let currentEditingIndex = -1;
let currentDeletingIndex = -1;

// Элементы для прокрутки
let scrollContainer;
let scrollShadowLeft;
let scrollShadowRight;
let scrollProgress;

// Функция для получения CSS класса статуса
function getStatusClass(status) {
    if (status === 'Подписано') return 'status-badge--completed';
    if (status === 'На согласовании') return 'status-badge--pending';
    if (status === 'Замечания') return 'status-badge--rejected';
    if (status === 'Не направлено') return 'status-badge--not-sent';
    if (status === 'В работе') return 'status-badge--in-work';
    if (status === 'Создан') return 'status-badge--created';
    if (status === 'Завершен') return 'status-badge--completed';
    if (status.includes('Замечания')) return 'status-badge--rejected';
    if (status.includes('согласовании')) return 'status-badge--pending';
    if (status.includes('работе')) return 'status-badge--in-work';
    return 'status-badge--not-sent';
}

// Функция для определения общего статуса документа
function calculateOverallStatus(contractor, customerSupervision, authorSupervision, constructionControl) {
    if (contractor === 'Создан' || contractor === 'В работе') {
        return 'В работе подрядчика';
    }

    if ([contractor, customerSupervision, authorSupervision, constructionControl].includes('Замечания')) {
        if (authorSupervision === 'Замечания') return 'Замечания АН';
        if (customerSupervision === 'Замечания') return 'Замечания ТЗ';
        if (constructionControl === 'Замечания') return 'Замечания СК';
        return 'Замечания';
    }

    if ([contractor, customerSupervision, authorSupervision, constructionControl].every(status => status === 'Подписано')) {
        return 'Завершен';
    }

    if ([customerSupervision, authorSupervision, constructionControl].some(status => status === 'На согласовании')) {
        return 'На согласовании';
    }

    return 'На согласовании';
}

// Функция для обновления статистики
function updateStats() {
    const totalDocs = documentsData.length;
    const completedDocs = documentsData.filter(doc => doc['Статус'] === 'Завершен').length;
    const pendingDocs = documentsData.filter(doc => doc['Статус'].includes('согласовании')).length;
    const rejectedDocs = documentsData.filter(doc => doc['Статус'].includes('Замечания')).length;

    document.getElementById('totalDocs').textContent = totalDocs;
    document.getElementById('completedDocs').textContent = completedDocs;
    document.getElementById('pendingDocs').textContent = pendingDocs;
    document.getElementById('rejectedDocs').textContent = rejectedDocs;
}

// ФУНКЦИИ ДЛЯ УПРАВЛЕНИЯ ПРОКРУТКОЙ

// Обновление индикаторов прокрутки
function updateScrollIndicators() {
    if (!scrollContainer) return;

    const { scrollLeft, scrollWidth, clientWidth } = scrollContainer;
    const maxScroll = scrollWidth - clientWidth;
    
    // Обновляем тени
    if (scrollLeft <= 5) {
        scrollShadowLeft.classList.remove('visible');
        scrollShadowLeft.classList.add('hidden');
    } else {
        scrollShadowLeft.classList.add('visible');
        scrollShadowLeft.classList.remove('hidden');
    }

    if (scrollLeft >= maxScroll - 5) {
        scrollShadowRight.classList.remove('visible');
        scrollShadowRight.classList.add('hidden');
    } else {
        scrollShadowRight.classList.add('visible');
        scrollShadowRight.classList.remove('hidden');
    }

    // Обновляем прогресс-бар
    if (scrollProgress && maxScroll > 0) {
        const progressPercentage = (scrollLeft / maxScroll) * 100;
        scrollProgress.style.width = `${Math.min(100, Math.max(0, progressPercentage))}%`;
    }
}

// Плавная прокрутка к позиции
function smoothScrollTo(position) {
    if (!scrollContainer) return;
    
    scrollContainer.scrollTo({
        left: position,
        behavior: 'smooth'
    });
}

// Прокрутка к началу таблицы
function scrollToStart() {
    smoothScrollTo(0);
}

// Прокрутка к концу таблицы
function scrollToEnd() {
    if (!scrollContainer) return;
    const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
    smoothScrollTo(maxScroll);
}

// Функция для отображения таблицы
function renderTable() {
    const tbody = document.getElementById('docsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';

    documentsData.forEach((doc, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${doc['Номер документа']}</td>
            <td>${doc['Тип документа']}</td>
            <td>${doc['Наименование работ/материалов']}</td>
            <td>${doc['Дата создания']}</td>
            <td><span class="status-badge ${getStatusClass(doc['Подрядчик'])}">${doc['Подрядчик']}</span></td>
            <td><span class="status-badge ${getStatusClass(doc['Технадзор заказчика'])}">${doc['Технадзор заказчика']}</span></td>
            <td><span class="status-badge ${getStatusClass(doc['Авторский надзор'])}">${doc['Авторский надзор']}</span></td>
            <td><span class="status-badge ${getStatusClass(doc['Строительный контроль'])}">${doc['Строительный контроль']}</span></td>
            <td><span class="status-badge ${getStatusClass(doc['Статус'])}">${doc['Статус']}</span></td>
            <td>${doc['Срок согласования']}</td>
            <td>${doc['Примечания']}</td>
            <td><button class="edit-btn" data-index="${index}">✏️ Редактировать</button></td>
        `;
        tbody.appendChild(row);
    });

    // Добавляем обработчики событий для кнопок редактирования
    const editButtons = tbody.querySelectorAll('.edit-btn');
    editButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const index = parseInt(this.getAttribute('data-index'));
            console.log('Edit button clicked for index:', index);
            openEditModal(index);
        });
    });

    updateStats();
    
    // Обновляем индикаторы прокрутки после рендера
    setTimeout(() => {
        updateScrollIndicators();
    }, 100);
}

// Функция для открытия модального окна редактирования
function openEditModal(index) {
    console.log('Opening edit modal for index:', index);
    if (index < 0 || index >= documentsData.length) {
        console.error('Invalid index:', index);
        return;
    }
    
    currentEditingIndex = index;
    const doc = documentsData[index];
    
    // Заполняем поля формы
    const editDocNumber = document.getElementById('editDocNumber');
    const editDocType = document.getElementById('editDocType');
    const editWorkName = document.getElementById('editWorkName');
    const editContractor = document.getElementById('editContractor');
    const editCustomerSupervision = document.getElementById('editCustomerSupervision');
    const editAuthorSupervision = document.getElementById('editAuthorSupervision');
    const editConstructionControl = document.getElementById('editConstructionControl');
    const editNotes = document.getElementById('editNotes');
    
    if (editDocNumber) editDocNumber.value = doc['Номер документа'];
    if (editDocType) editDocType.value = doc['Тип документа'];
    if (editWorkName) editWorkName.value = doc['Наименование работ/материалов'];
    if (editContractor) editContractor.value = doc['Подрядчик'];
    if (editCustomerSupervision) editCustomerSupervision.value = doc['Технадзор заказчика'];
    if (editAuthorSupervision) editAuthorSupervision.value = doc['Авторский надзор'];
    if (editConstructionControl) editConstructionControl.value = doc['Строительный контроль'];
    if (editNotes) editNotes.value = doc['Примечания'];
    
    updateStatusPreview();
    
    const modal = document.getElementById('editModal');
    if (modal) {
        modal.classList.remove('hidden');
        console.log('Edit modal opened successfully');
    } else {
        console.error('Edit modal not found');
    }
}

// Функция для закрытия модального окна редактирования
function closeEditModal() {
    const modal = document.getElementById('editModal');
    if (modal) {
        modal.classList.add('hidden');
    }
    currentEditingIndex = -1;
}

// Функция для открытия модального окна удаления
function openDeleteModal(index) {
    if (index < 0 || index >= documentsData.length) return;
    
    currentDeletingIndex = index;
    const doc = documentsData[index];
    
    const deleteDocName = document.getElementById('deleteDocName');
    if (deleteDocName) {
        deleteDocName.textContent = doc['Номер документа'];
    }
    
    const modal = document.getElementById('deleteModal');
    if (modal) {
        modal.classList.remove('hidden');
    }
}

// Функция для закрытия модального окна удаления
function closeDeleteModal() {
    const modal = document.getElementById('deleteModal');
    if (modal) {
        modal.classList.add('hidden');
    }
    currentDeletingIndex = -1;
}

// Функция для подтверждения удаления
function confirmDelete() {
    if (currentDeletingIndex === -1) return;
    
    const deletedDoc = documentsData[currentDeletingIndex];
    documentsData.splice(currentDeletingIndex, 1);
    
    renderTable();
    closeDeleteModal();
    closeEditModal();
    
    showNotification(`Документ ${deletedDoc['Номер документа']} успешно удален!`, 'error');
}

// Функция для обновления предварительного статуса
function updateStatusPreview() {
    const editContractor = document.getElementById('editContractor');
    const editCustomerSupervision = document.getElementById('editCustomerSupervision');
    const editAuthorSupervision = document.getElementById('editAuthorSupervision');
    const editConstructionControl = document.getElementById('editConstructionControl');
    const statusPreview = document.getElementById('statusPreview');
    
    if (!editContractor || !editCustomerSupervision || !editAuthorSupervision || !editConstructionControl || !statusPreview) {
        return;
    }
    
    const contractor = editContractor.value;
    const customerSupervision = editCustomerSupervision.value;
    const authorSupervision = editAuthorSupervision.value;
    const constructionControl = editConstructionControl.value;
    
    const overallStatus = calculateOverallStatus(contractor, customerSupervision, authorSupervision, constructionControl);
    statusPreview.value = overallStatus;
}

// Функция для сохранения изменений
function saveChanges() {
    if (currentEditingIndex === -1) return;
    
    const editContractor = document.getElementById('editContractor');
    const editCustomerSupervision = document.getElementById('editCustomerSupervision');
    const editAuthorSupervision = document.getElementById('editAuthorSupervision');
    const editConstructionControl = document.getElementById('editConstructionControl');
    const editNotes = document.getElementById('editNotes');
    
    if (!editContractor || !editCustomerSupervision || !editAuthorSupervision || !editConstructionControl || !editNotes) {
        console.error('Form elements not found');
        return;
    }
    
    const contractor = editContractor.value;
    const customerSupervision = editCustomerSupervision.value;
    const authorSupervision = editAuthorSupervision.value;
    const constructionControl = editConstructionControl.value;
    const notes = editNotes.value;
    
    const overallStatus = calculateOverallStatus(contractor, customerSupervision, authorSupervision, constructionControl);
    
    // Обновляем данные
    documentsData[currentEditingIndex]['Подрядчик'] = contractor;
    documentsData[currentEditingIndex]['Технадзор заказчика'] = customerSupervision;
    documentsData[currentEditingIndex]['Авторский надзор'] = authorSupervision;
    documentsData[currentEditingIndex]['Строительный контроль'] = constructionControl;
    documentsData[currentEditingIndex]['Статус'] = overallStatus;
    documentsData[currentEditingIndex]['Примечания'] = notes;
    
    // Обновляем таблицу
    renderTable();
    
    // Закрываем модальное окно
    closeEditModal();
    
    // Показываем уведомление
    showNotification('Изменения успешно сохранены!');
}

// Функция для показа уведомлений
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notificationText');
    
    if (!notification || !notificationText) return;
    
    notificationText.textContent = message;
    
    // Удаляем предыдущие классы типов
    notification.classList.remove('error');
    
    // Добавляем класс типа если не success
    if (type !== 'success') {
        notification.classList.add(type);
    }
    
    notification.classList.remove('hidden');
    
    // Автоматически скрыть через 4 секунды для ошибок, 3 для успеха
    const timeout = type === 'error' ? 4000 : 3000;
    setTimeout(() => {
        notification.classList.add('hidden');
    }, timeout);
}

// Функция для экспорта в Excel с отдельными листами
function exportToExcel() {
    console.log('Starting Excel export...');
    
    if (typeof XLSX === 'undefined') {
        console.error('XLSX library not loaded');
        showNotification('Ошибка: библиотека XLSX не загружена', 'error');
        return;
    }

    try {
        const workbook = XLSX.utils.book_new();
        
        const documentTypes = {
            'Акт входного контроля': [],
            'Акт скрытых работ': [],
            'Исполнительная схема': []
        };
        
        documentsData.forEach(doc => {
            const type = doc['Тип документа'];
            if (documentTypes[type]) {
                documentTypes[type].push(doc);
            }
        });
        
        Object.keys(documentTypes).forEach(type => {
            if (documentTypes[type].length > 0) {
                const worksheet = XLSX.utils.json_to_sheet(documentTypes[type]);
                
                const columnWidths = [
                    { wch: 15 }, { wch: 25 }, { wch: 40 }, { wch: 15 }, 
                    { wch: 20 }, { wch: 25 }, { wch: 20 }, { wch: 25 }, 
                    { wch: 20 }, { wch: 18 }, { wch: 30 }
                ];
                worksheet['!cols'] = columnWidths;
                
                let sheetName;
                if (type === 'Акт входного контроля') sheetName = 'Акты входного контроля';
                else if (type === 'Акт скрытых работ') sheetName = 'Акты скрытых работ';
                else if (type === 'Исполнительная схема') sheetName = 'Исполнительные схемы';
                
                XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
            }
        });
        
        // Статистика
        const stats = [
            { 'Показатель': 'Всего документов', 'Количество': documentsData.length },
            { 'Показатель': 'Завершено', 'Количество': documentsData.filter(doc => doc['Статус'] === 'Завершен').length },
            { 'Показатель': 'На согласовании', 'Количество': documentsData.filter(doc => doc['Статус'].includes('согласовании')).length },
            { 'Показатель': 'С замечаниями', 'Количество': documentsData.filter(doc => doc['Статус'].includes('Замечания')).length },
            { 'Показатель': 'В работе подрядчика', 'Количество': documentsData.filter(doc => doc['Статус'].includes('работе')).length }
        ];
        
        Object.keys(documentTypes).forEach(type => {
            stats.push({ 
                'Показатель': `${type} - всего`, 
                'Количество': documentTypes[type].length 
            });
        });
        
        const statsWorksheet = XLSX.utils.json_to_sheet(stats);
        statsWorksheet['!cols'] = [{ wch: 30 }, { wch: 15 }];
        XLSX.utils.book_append_sheet(workbook, statsWorksheet, 'Общая статистика');
        
        const today = new Date();
        const dateString = today.toLocaleDateString('ru-RU').replace(/\./g, '-');
        const filename = `Исполнительная_документация_${dateString}.xlsx`;
        
        XLSX.writeFile(workbook, filename);
        showNotification('Excel файл успешно экспортирован!');
    } catch (error) {
        console.error('Ошибка при экспорте:', error);
        showNotification('Ошибка при экспорте в Excel: ' + error.message, 'error');
    }
}

// Инициализация приложения
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app...');
    
    // Инициализируем элементы прокрутки
    scrollContainer = document.getElementById('tableScrollContainer');
    scrollShadowLeft = document.getElementById('scrollShadowLeft');
    scrollShadowRight = document.getElementById('scrollShadowRight');
    scrollProgress = document.getElementById('scrollProgress');
    
    // Проверяем наличие всех элементов
    if (!scrollContainer) console.warn('Scroll container not found');
    if (!scrollShadowLeft) console.warn('Left scroll shadow not found');
    if (!scrollShadowRight) console.warn('Right scroll shadow not found');
    if (!scrollProgress) console.warn('Scroll progress not found');
    
    // Обработчик прокрутки
    if (scrollContainer) {
        scrollContainer.addEventListener('scroll', updateScrollIndicators);
        console.log('Scroll event listener added');
    }
    
    // Обработчики для кнопок навигации
    const scrollToStartBtn = document.getElementById('scrollToStart');
    const scrollToEndBtn = document.getElementById('scrollToEnd');
    
    if (scrollToStartBtn) {
        scrollToStartBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Scroll to start clicked');
            scrollToStart();
        });
    } else {
        console.warn('Scroll to start button not found');
    }
    
    if (scrollToEndBtn) {
        scrollToEndBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Scroll to end clicked');
            scrollToEnd();
        });
    } else {
        console.warn('Scroll to end button not found');
    }
    
    renderTable();
    
    // Обработчики событий для модального окна редактирования
    const closeModal = document.getElementById('closeModal');
    const cancelEdit = document.getElementById('cancelEdit');
    const saveEdit = document.getElementById('saveEdit');
    const deleteDoc = document.getElementById('deleteDoc');
    
    if (closeModal) closeModal.addEventListener('click', closeEditModal);
    if (cancelEdit) cancelEdit.addEventListener('click', closeEditModal);
    if (saveEdit) saveEdit.addEventListener('click', saveChanges);
    
    // Обработчик кнопки удаления
    if (deleteDoc) {
        deleteDoc.addEventListener('click', function() {
            if (currentEditingIndex !== -1) {
                openDeleteModal(currentEditingIndex);
            }
        });
    }
    
    // Обработчики событий для модального окна удаления
    const closeDeleteModal = document.getElementById('closeDeleteModal');
    const cancelDelete = document.getElementById('cancelDelete');
    const confirmDeleteBtn = document.getElementById('confirmDelete');
    
    if (closeDeleteModal) closeDeleteModal.addEventListener('click', closeDeleteModal);
    if (cancelDelete) cancelDelete.addEventListener('click', closeDeleteModal);
    if (confirmDeleteBtn) confirmDeleteBtn.addEventListener('click', confirmDelete);
    
    // Закрытие модальных окон по клику на overlay
    const editModalOverlay = document.querySelector('#editModal .modal-overlay');
    const deleteModalOverlay = document.querySelector('#deleteModal .modal-overlay');
    
    if (editModalOverlay) {
        editModalOverlay.addEventListener('click', closeEditModal);
    }
    
    if (deleteModalOverlay) {
        deleteModalOverlay.addEventListener('click', closeDeleteModal);
    }
    
    // Обработчики изменения статусов для обновления предварительного статуса
    ['editContractor', 'editCustomerSupervision', 'editAuthorSupervision', 'editConstructionControl'].forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('change', updateStatusPreview);
        }
    });
    
    // Обработчик экспорта
    const exportBtn = document.getElementById('exportBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Export button clicked');
            exportToExcel();
        });
    }
    
    // Обработчик закрытия уведомления
    const closeNotificationBtn = document.getElementById('closeNotification');
    if (closeNotificationBtn) {
        closeNotificationBtn.addEventListener('click', function() {
            document.getElementById('notification').classList.add('hidden');
        });
    }
    
    // Закрытие модальных окон по Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeEditModal();
            closeDeleteModal();
        }
    });
    
    // Обработчик изменения размера окна для обновления индикаторов прокрутки
    window.addEventListener('resize', function() {
        setTimeout(updateScrollIndicators, 100);
    });
    
    // Инициальное обновление индикаторов прокрутки
    setTimeout(() => {
        updateScrollIndicators();
        console.log('Initial scroll indicators updated');
    }, 500);
    
    console.log('App initialized successfully');
});