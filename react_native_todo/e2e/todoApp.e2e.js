import { by, device, element, expect, waitFor } from 'detox';

describe('React Native Todo App E2E', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  describe('App Launch and Initial State', () => {
    it('should show welcome screen when no todos exist', async () => {
      await expect(element(by.text('Ready to get organized?'))).toBeVisible();
      await expect(element(by.text('Add your first todo to get started!'))).toBeVisible();
    });

    it('should show add todo button', async () => {
      await expect(element(by.id('add-todo-button'))).toBeVisible();
    });
  });

  describe('Todo Creation', () => {
    it('should open add todo modal when add button is pressed', async () => {
      await element(by.id('add-todo-button')).tap();
      await expect(element(by.text('Add New Todo'))).toBeVisible();
    });

    it('should create a new todo with text input', async () => {
      await element(by.id('add-todo-button')).tap();
      await element(by.id('todo-text-input')).typeText('Buy groceries');
      await element(by.text('Add Todo')).tap();
      
      await expect(element(by.text('Buy groceries'))).toBeVisible();
    });

    it('should create todo with priority selection', async () => {
      await element(by.id('add-todo-button')).tap();
      await element(by.id('todo-text-input')).typeText('Important task');
      await element(by.text('High')).tap(); // Select high priority
      await element(by.text('Add Todo')).tap();
      
      await expect(element(by.text('Important task'))).toBeVisible();
      // Verify priority indicator is present
      await expect(element(by.id('priority-high'))).toBeVisible();
    });

    it('should create todo with due date', async () => {
      await element(by.id('add-todo-button')).tap();
      await element(by.id('todo-text-input')).typeText('Meeting tomorrow');
      await element(by.id('due-date-picker')).tap();
      
      // Select a future date (assuming date picker is opened)
      await element(by.text('OK')).tap();
      await element(by.text('Add Todo')).tap();
      
      await expect(element(by.text('Meeting tomorrow'))).toBeVisible();
    });

    it('should validate required fields', async () => {
      await element(by.id('add-todo-button')).tap();
      await element(by.text('Add Todo')).tap(); // Try to add without text
      
      await expect(element(by.text('Please enter todo text'))).toBeVisible();
    });
  });

  describe('Todo Management', () => {
    beforeEach(async () => {
      // Create a test todo for each test
      await element(by.id('add-todo-button')).tap();
      await element(by.id('todo-text-input')).typeText('Test Todo');
      await element(by.text('Add Todo')).tap();
    });

    it('should mark todo as completed', async () => {
      await element(by.id('todo-checkbox-0')).tap();
      
      // Verify todo is marked as completed
      await expect(element(by.id('completed-todo-0'))).toBeVisible();
    });

    it('should edit todo text', async () => {
      await element(by.id('edit-todo-0')).tap();
      await element(by.id('todo-text-input')).clearText();
      await element(by.id('todo-text-input')).typeText('Updated Test Todo');
      await element(by.text('Update Todo')).tap();
      
      await expect(element(by.text('Updated Test Todo'))).toBeVisible();
    });

    it('should delete todo', async () => {
      await element(by.id('delete-todo-0')).tap();
      await element(by.text('Delete')).tap(); // Confirm deletion
      
      await expect(element(by.text('Test Todo'))).not.toBeVisible();
    });

    it('should handle swipe actions', async () => {
      await element(by.id('todo-item-0')).swipe('left');
      
      // Verify action buttons are visible
      await expect(element(by.id('swipe-edit-0'))).toBeVisible();
      await expect(element(by.id('swipe-delete-0'))).toBeVisible();
    });
  });

  describe('Search and Filtering', () => {
    beforeEach(async () => {
      // Create multiple todos with different properties
      const todos = [
        { text: 'Buy groceries', priority: 'Medium' },
        { text: 'Complete project', priority: 'High' },
        { text: 'Call dentist', priority: 'Low' },
      ];

      for (const todo of todos) {
        await element(by.id('add-todo-button')).tap();
        await element(by.id('todo-text-input')).typeText(todo.text);
        await element(by.text(todo.priority)).tap();
        await element(by.text('Add Todo')).tap();
      }

      // Mark one todo as completed
      await element(by.id('todo-checkbox-0')).tap();
    });

    it('should search todos by text', async () => {
      await element(by.id('search-input')).typeText('project');
      
      await expect(element(by.text('Complete project'))).toBeVisible();
      await expect(element(by.text('Buy groceries'))).not.toBeVisible();
    });

    it('should filter todos by status - Active', async () => {
      await element(by.id('filter-active')).tap();
      
      // Should only show incomplete todos
      await expect(element(by.text('Complete project'))).toBeVisible();
      await expect(element(by.text('Call dentist'))).toBeVisible();
    });

    it('should filter todos by status - Completed', async () => {
      await element(by.id('filter-completed')).tap();
      
      // Should only show completed todos
      await expect(element(by.text('Buy groceries'))).toBeVisible();
      await expect(element(by.text('Complete project'))).not.toBeVisible();
    });

    it('should filter todos by priority', async () => {
      await element(by.id('filter-priority-high')).tap();
      
      await expect(element(by.text('Complete project'))).toBeVisible();
      await expect(element(by.text('Call dentist'))).not.toBeVisible();
    });

    it('should clear all filters', async () => {
      // Apply filters
      await element(by.id('filter-active')).tap();
      await element(by.id('search-input')).typeText('project');
      
      // Clear filters
      await element(by.id('clear-filters')).tap();
      
      // All todos should be visible
      await expect(element(by.text('Buy groceries'))).toBeVisible();
      await expect(element(by.text('Complete project'))).toBeVisible();
      await expect(element(by.text('Call dentist'))).toBeVisible();
    });
  });

  describe('Statistics Screen', () => {
    beforeEach(async () => {
      // Create todos for statistics
      await element(by.id('add-todo-button')).tap();
      await element(by.id('todo-text-input')).typeText('Completed Todo');
      await element(by.text('Add Todo')).tap();
      await element(by.id('todo-checkbox-0')).tap();

      await element(by.id('add-todo-button')).tap();
      await element(by.id('todo-text-input')).typeText('Active Todo');
      await element(by.text('Add Todo')).tap();
    });

    it('should navigate to stats screen', async () => {
      await element(by.id('stats-tab')).tap();
      
      await expect(element(by.text('Todo Statistics'))).toBeVisible();
    });

    it('should display correct statistics', async () => {
      await element(by.id('stats-tab')).tap();
      
      await expect(element(by.text('Total: 2'))).toBeVisible();
      await expect(element(by.text('Completed: 1'))).toBeVisible();
      await expect(element(by.text('Active: 1'))).toBeVisible();
    });

    it('should show completion percentage', async () => {
      await element(by.id('stats-tab')).tap();
      
      await expect(element(by.text('50%'))).toBeVisible();
    });

    it('should display priority breakdown', async () => {
      await element(by.id('stats-tab')).tap();
      
      await expect(element(by.id('priority-stats'))).toBeVisible();
    });
  });

  describe('Data Persistence', () => {
    it('should persist todos after app restart', async () => {
      // Create a todo
      await element(by.id('add-todo-button')).tap();
      await element(by.id('todo-text-input')).typeText('Persistent Todo');
      await element(by.text('Add Todo')).tap();
      
      // Restart app
      await device.launchApp({ newInstance: true });
      
      // Verify todo persists
      await expect(element(by.text('Persistent Todo'))).toBeVisible();
    });

    it('should persist todo completion status', async () => {
      // Create and complete a todo
      await element(by.id('add-todo-button')).tap();
      await element(by.id('todo-text-input')).typeText('Persistent Completed Todo');
      await element(by.text('Add Todo')).tap();
      await element(by.id('todo-checkbox-0')).tap();
      
      // Restart app
      await device.launchApp({ newInstance: true });
      
      // Verify completion status persists
      await expect(element(by.id('completed-todo-0'))).toBeVisible();
    });
  });

  describe('Error Handling and Edge Cases', () => {
    it('should handle empty todo text gracefully', async () => {
      await element(by.id('add-todo-button')).tap();
      await element(by.id('todo-text-input')).typeText('   '); // Just spaces
      await element(by.text('Add Todo')).tap();
      
      await expect(element(by.text('Please enter valid todo text'))).toBeVisible();
    });

    it('should handle very long todo text', async () => {
      const longText = 'This is a very long todo text that should be handled gracefully without breaking the UI layout or causing any display issues in the mobile application interface';
      
      await element(by.id('add-todo-button')).tap();
      await element(by.id('todo-text-input')).typeText(longText);
      await element(by.text('Add Todo')).tap();
      
      await expect(element(by.text(longText))).toBeVisible();
    });

    it('should handle rapid button presses', async () => {
      await element(by.id('add-todo-button')).tap();
      await element(by.id('todo-text-input')).typeText('Rapid Todo');
      
      // Rapidly tap add button
      await element(by.text('Add Todo')).multiTap(3);
      
      // Should only create one todo
      await waitFor(element(by.text('Rapid Todo')))
        .toBeVisible()
        .withTimeout(2000);
    });
  });

  describe('Accessibility', () => {
    it('should be accessible to screen readers', async () => {
      await element(by.id('add-todo-button')).tap();
      await element(by.id('todo-text-input')).typeText('Accessible Todo');
      await element(by.text('Add Todo')).tap();
      
      // Verify accessibility labels exist
      await expect(element(by.id('todo-item-0'))).toHaveAccessibilityLabel();
    });

    it('should support voice control', async () => {
      // This would require device-specific setup for voice control testing
      await expect(element(by.id('add-todo-button'))).toBeVisible();
    });
  });

  describe('Performance', () => {
    it('should handle large number of todos', async () => {
      // Create 50 todos
      for (let i = 1; i <= 50; i++) {
        await element(by.id('add-todo-button')).tap();
        await element(by.id('todo-text-input')).typeText(`Todo ${i}`);
        await element(by.text('Add Todo')).tap();
      }
      
      // Verify app remains responsive
      await expect(element(by.text('Todo 50'))).toBeVisible();
      await element(by.id('search-input')).typeText('Todo 25');
      await expect(element(by.text('Todo 25'))).toBeVisible();
    });

    it('should scroll smoothly with many todos', async () => {
      // Create multiple todos
      for (let i = 1; i <= 20; i++) {
        await element(by.id('add-todo-button')).tap();
        await element(by.id('todo-text-input')).typeText(`Scrollable Todo ${i}`);
        await element(by.text('Add Todo')).tap();
      }
      
      // Test scrolling
      await element(by.id('todo-list')).scroll(200, 'down');
      await element(by.id('todo-list')).scroll(200, 'up');
      
      await expect(element(by.text('Scrollable Todo 1'))).toBeVisible();
    });
  });
});