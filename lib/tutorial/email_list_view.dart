import 'package:flutter/material.dart';

import 'package:monti_pallidi_website/tutorial/models/data.dart' as data;
import 'package:monti_pallidi_website/tutorial/models/models.dart';
import 'package:monti_pallidi_website/tutorial/email_widget.dart';
import 'package:monti_pallidi_website/tutorial/search_bar.dart' as search_bar;

class EmailListView extends StatelessWidget {
  final int? selectedIndex;
  final ValueChanged<int>? onSelected;
  final User currentUser;

  const EmailListView({
    super.key,
    this.selectedIndex,
    this.onSelected,
    required this.currentUser,
  });

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 8.0),
      child: ListView(
        children: [
          const SizedBox(height: 8),
          search_bar.SearchBar(currentUser: currentUser),
          const SizedBox(height: 8),
          ...List.generate(data.emails.length, (index) {
            return Padding(
              padding: const EdgeInsets.only(bottom: 8.0),
              child: EmailWidget(
                email: data.emails[index],
                onSelected: onSelected != null
                    ? () {
                        onSelected!(index);
                      }
                    : null,
                isSelected: selectedIndex == index,
              ),
            );
          })
        ],
      ),
    );
  }
}
